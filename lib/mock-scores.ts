import type { SupabaseClient } from '@supabase/supabase-js'
import type { MockQuestion } from '@/data/mocks/types'

export type ReadingBreakdown = Record<string, { correct: number; total: number }>

export type MockScore = {
  best: number
  last: number
  attempts: number
  date: string
  breakdown?: ReadingBreakdown // résultats par reading de la dernière tentative
}
export type MockScores = Record<string, MockScore> // clé : `${topicId}/${mockId}`

const KEY = 'cp-mock-scores'

export const scoreKey = (topicId: string, mockId: string) => `${topicId}/${mockId}`

export function readLocalScores(): MockScores {
  if (typeof window === 'undefined') return {}
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? '{}') as MockScores
  } catch {
    return {}
  }
}

function writeLocal(key: string, pct: number, breakdown: ReadingBreakdown) {
  const all = readLocalScores()
  const prev = all[key]
  all[key] = {
    best: Math.max(prev?.best ?? 0, pct),
    last: pct,
    attempts: (prev?.attempts ?? 0) + 1,
    date: new Date().toISOString(),
    breakdown,
  }
  window.localStorage.setItem(KEY, JSON.stringify(all))
}

// Les questions ratées d'un mock rejoignent la révision espacée, comme celles de la pratique libre.
async function addToReview(supabase: SupabaseClient, userId: string, topicId: string, wrong: MockQuestion[]) {
  if (wrong.length === 0) return
  // Pas de doublon si le mock est refait
  const { data: existing } = await supabase
    .from('spaced_repetition_cards')
    .select('question_data->>id')
    .eq('user_id', userId)
    .in(
      'question_data->>id',
      wrong.map((q) => q.id)
    )
  const known = new Set((existing as { id: string }[] | null)?.map((r) => r.id) ?? [])
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)

  const rows = wrong
    .filter((q) => !known.has(q.id))
    .map((q) => ({
      user_id: userId,
      topic_id: topicId,
      question_text: q.stem,
      difficulty: 'medium',
      next_review_date: tomorrow.toISOString(),
      question_data: {
        source: 'mock',
        id: q.id,
        reading: q.reading,
        question_text: q.stem,
        exhibits: q.exhibits ?? [],
        option_a: q.options[0],
        option_b: q.options[1],
        option_c: q.options[2],
        correct_answer: q.answer,
        explanation: q.explanation,
      },
    }))
  if (rows.length === 0) return
  const { error } = await supabase.from('spaced_repetition_cards').insert(rows)
  if (error) console.error('Review cards not saved:', error.message)
}

// Enregistre un résultat : toujours en local, et sur le compte si l'utilisateur est connecté.
export async function saveMockAttempt(
  supabase: SupabaseClient,
  userId: string | null,
  attempt: {
    topicId: string
    mockId: string
    correct: number
    total: number
    timeTaken: number
    answers: (string | null)[]
    breakdown: ReadingBreakdown
    wrong: MockQuestion[]
  }
) {
  const pct = Math.round((attempt.correct / attempt.total) * 1000) / 10
  writeLocal(scoreKey(attempt.topicId, attempt.mockId), pct, attempt.breakdown)
  if (!userId) return
  const { error } = await supabase.from('mock_attempts').insert({
    user_id: userId,
    topic_id: attempt.topicId,
    mock_id: attempt.mockId,
    correct_answers: attempt.correct,
    total_questions: attempt.total,
    score_percentage: pct,
    time_taken: attempt.timeTaken,
    answers: attempt.answers,
    reading_breakdown: attempt.breakdown,
  })
  if (error) console.error('Mock result not saved:', error.message)
  await addToReview(supabase, userId, attempt.topicId, attempt.wrong)
}

// Examen fixe de 180 questions : résultat dans exam_simulations, ventilé par matière,
// et questions ratées ajoutées à la révision espacée (groupées par matière).
export async function saveExamAttempt(
  supabase: SupabaseClient,
  userId: string | null,
  attempt: {
    correct: number
    total: number
    timeTaken: number
    breakdown: ReadingBreakdown
    wrong: MockQuestion[]
    topicIdByReading: Record<string, string>
  }
) {
  if (!userId) return
  const topicBreakdown: ReadingBreakdown = {}
  for (const [reading, r] of Object.entries(attempt.breakdown)) {
    const topicId = attempt.topicIdByReading[reading]
    if (topicId) topicBreakdown[topicId] = r
  }
  const { error } = await supabase.from('exam_simulations').insert({
    user_id: userId,
    total_questions: attempt.total,
    correct_answers: attempt.correct,
    score_percentage: Math.round((attempt.correct / attempt.total) * 10000) / 100,
    time_taken: attempt.timeTaken,
    topic_breakdown: topicBreakdown,
  })
  if (error) console.error('Exam result not saved:', error.message)
  const byTopic = new Map<string, MockQuestion[]>()
  for (const q of attempt.wrong) {
    const topicId = attempt.topicIdByReading[q.reading]
    if (!topicId) continue
    byTopic.set(topicId, [...(byTopic.get(topicId) ?? []), q])
  }
  for (const [topicId, qs] of byTopic) await addToReview(supabase, userId, topicId, qs)
}

type AttemptRow = {
  topic_id: string
  mock_id: string
  score_percentage: number
  completed_at: string
  reading_breakdown: ReadingBreakdown | null
}

// Fusionne les scores locaux et ceux du compte (le compte suit l'utilisateur d'un appareil à l'autre).
export async function loadMockScores(supabase: SupabaseClient, userId: string | null): Promise<MockScores> {
  const scores = readLocalScores()
  if (!userId) return scores
  const { data, error } = await supabase
    .from('mock_attempts')
    .select('topic_id, mock_id, score_percentage, completed_at, reading_breakdown')
    .eq('user_id', userId)
    .order('completed_at', { ascending: true })
  if (error || !data) return scores

  const remote: MockScores = {}
  for (const row of data as AttemptRow[]) {
    const key = scoreKey(row.topic_id, row.mock_id)
    const pct = Number(row.score_percentage)
    const prev = remote[key]
    remote[key] = {
      best: Math.max(prev?.best ?? 0, pct),
      last: pct,
      attempts: (prev?.attempts ?? 0) + 1,
      date: row.completed_at,
      breakdown: row.reading_breakdown ?? undefined,
    }
  }
  // Le compte fait foi quand il a des tentatives pour ce mock
  return { ...scores, ...remote }
}

// Agrège la dernière tentative de chaque mock d'une matière, par reading.
export function readingsSummary(scores: MockScores, topicId: string) {
  const agg: ReadingBreakdown = {}
  for (const [key, s] of Object.entries(scores)) {
    if (!key.startsWith(`${topicId}/`) || !s.breakdown) continue
    for (const [reading, r] of Object.entries(s.breakdown)) {
      const cur = agg[reading] ?? { correct: 0, total: 0 }
      agg[reading] = { correct: cur.correct + r.correct, total: cur.total + r.total }
    }
  }
  return Object.entries(agg)
    .map(([reading, r]) => ({ reading, ...r, pct: r.total ? r.correct / r.total : 0 }))
    .sort((a, b) => a.pct - b.pct)
}
