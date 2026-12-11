import { curriculum } from '@/data/curriculum'
import { questionBank } from '@/data/question-bank'
import { isFreeMock, mocksByTopic } from '@/data/mocks'

// Résumé d'une matière pour l'espace d'entraînement. Construit côté serveur :
// seuls des compteurs partent vers le navigateur, jamais les questions.
export type MockSummary = { id: string; count: number; free: boolean }
export type TopicSummary = {
  id: string
  code: string
  titleFr: string
  titleEn: string
  description: string
  bankCount: number
  mocks: MockSummary[]
}

export function topicSummary(topicId: string): TopicSummary | null {
  const t = curriculum.find((c) => c.id === topicId)
  if (!t) return null
  return {
    id: t.id,
    code: t.code,
    titleFr: t.titleFr,
    titleEn: t.titleEn,
    description: t.description,
    bankCount: questionBank[t.id]?.length ?? 0,
    mocks: (mocksByTopic[t.id] ?? []).map((m) => ({ id: m.id, count: m.questions.length, free: isFreeMock(m.id) })),
  }
}

export function allTopicSummaries(): TopicSummary[] {
  return curriculum.map((t) => topicSummary(t.id)!)
}
