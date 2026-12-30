'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createBrowserClient } from '@supabase/ssr'
import type { Choice, Mock, MockQuestion } from '@/data/mocks/types'
import { SECONDS_PER_QUESTION } from '@/data/mocks/types'
import { saveExamAttempt, saveMockAttempt, type ReadingBreakdown } from '@/lib/mock-scores'
import RichText from './RichText'
import Exhibit from './Exhibit'

const LETTERS: Choice[] = ['A', 'B', 'C']
const RED = '#ef6b6b'

function formatClock(s: number) {
  const m = Math.floor(s / 60)
  return `${m}:${String(s % 60).padStart(2, '0')}`
}

function QuestionBody({ q, index }: { q: MockQuestion; index: number }) {
  return (
    <>
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <span className="font-[var(--font-mono)] text-[12px] text-[var(--acc)]">Question {index + 1}</span>
        <span className="text-[12px] text-[var(--fg-3)]">{q.reading}</span>
      </div>
      <RichText text={q.stem} className="text-[15px] sm:text-[16px] text-[var(--fg-0)] leading-[1.65]" />
      {q.exhibits?.map((ex, i) => <Exhibit key={i} exhibit={ex} />)}
    </>
  )
}

type Phase = 'intro' | 'running' | 'review'

// Mode examen : un examen fixe de 180 questions tous sujets confondus.
// Les résultats vont dans exam_simulations (ventilés par matière) au lieu de mock_attempts.
export type ExamMode = {
  label: string
  backHref: string
  backLabel: string
  topicIdByReading: Record<string, string>
}

export default function MockRunner({ mock, topicTitle, exam }: { mock: Mock; topicTitle: string; exam?: ExamMode }) {
  const backHref = exam?.backHref ?? `/practice/${mock.topicId}`
  const backLabel = exam?.backLabel ?? 'Retour à la matière'
  const mockLabel = exam?.label ?? `Mock ${mock.id}`
  const supabase = useMemo(
    () => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!),
    []
  )
  const total = mock.questions.length
  const duration = total * SECONDS_PER_QUESTION

  const [phase, setPhase] = useState<Phase>('intro')
  const [userId, setUserId] = useState<string | null>(null)
  const [answers, setAnswers] = useState<(Choice | null)[]>(() => Array(total).fill(null))
  const [flagged, setFlagged] = useState<Set<number>>(new Set())
  const [current, setCurrent] = useState(0)
  const [timeLeft, setTimeLeft] = useState(duration)
  const [confirmSubmit, setConfirmSubmit] = useState(false)
  const [filter, setFilter] = useState<'all' | 'wrong' | 'flagged'>('all')
  const [timeUsed, setTimeUsed] = useState(0)

  const answersRef = useRef(answers)
  const timeLeftRef = useRef(duration)
  const finishedRef = useRef(false)

  useEffect(() => {
    answersRef.current = answers
  }, [answers])

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id ?? null))
  }, [supabase])

  const finish = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    const final = answersRef.current
    const correct = final.filter((a, i) => a === mock.questions[i].answer).length
    const used = duration - timeLeftRef.current
    setTimeUsed(used)
    setPhase('review')
    setConfirmSubmit(false)
    window.scrollTo({ top: 0 })
    const breakdown: ReadingBreakdown = {}
    mock.questions.forEach((q, i) => {
      const r = breakdown[q.reading] ?? { correct: 0, total: 0 }
      breakdown[q.reading] = { correct: r.correct + (final[i] === q.answer ? 1 : 0), total: r.total + 1 }
    })
    const wrong = mock.questions.filter((q, i) => final[i] !== q.answer)
    if (exam) {
      saveExamAttempt(supabase, userId, {
        correct,
        total,
        timeTaken: used,
        breakdown,
        wrong,
        topicIdByReading: exam.topicIdByReading,
      })
    } else {
      saveMockAttempt(supabase, userId, {
        topicId: mock.topicId,
        mockId: mock.id,
        correct,
        total,
        timeTaken: used,
        answers: final,
        breakdown,
        wrong,
      })
    }
  }, [duration, exam, mock, supabase, total, userId])

  const finishRef = useRef(finish)
  useEffect(() => {
    finishRef.current = finish
  }, [finish])

  // Chrono : à zéro, le mock est corrigé avec les réponses données jusque-là.
  useEffect(() => {
    if (phase !== 'running') return
    const timer = setInterval(() => {
      const next = Math.max(timeLeftRef.current - 1, 0)
      timeLeftRef.current = next
      setTimeLeft(next)
      if (next === 0) {
        clearInterval(timer)
        finishRef.current()
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [phase])

  // Avertit avant de quitter la page en plein mock
  useEffect(() => {
    if (phase !== 'running') return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [phase])

  const choose = useCallback(
    (c: Choice) => setAnswers((prev) => prev.map((a, i) => (i === current ? c : a))),
    [current]
  )

  // Raccourcis clavier : A/B/C pour répondre, flèches pour naviguer
  useEffect(() => {
    if (phase !== 'running') return
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return
      const k = e.key.toUpperCase()
      if (k === 'A' || k === 'B' || k === 'C') choose(k)
      else if (e.key === 'ArrowRight') setCurrent((i) => Math.min(i + 1, total - 1))
      else if (e.key === 'ArrowLeft') setCurrent((i) => Math.max(i - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, choose, total])

  function start() {
    finishedRef.current = false
    timeLeftRef.current = duration
    setAnswers(Array(total).fill(null))
    setFlagged(new Set())
    setCurrent(0)
    setTimeLeft(duration)
    setFilter('all')
    setPhase('running')
    window.scrollTo({ top: 0 })
  }

  function toggleFlag(i: number) {
    setFlagged((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  const answeredCount = answers.filter(Boolean).length
  const readings = useMemo(() => Array.from(new Set(mock.questions.map((q) => q.reading))), [mock])

  // ---------- Intro ----------
  if (phase === 'intro') {
    return (
      <div className="min-h-screen bg-[var(--bg-0)] text-[var(--fg-0)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <Link href={backHref} className="text-[13px] text-[var(--fg-3)] hover:text-[var(--acc)]" style={{ textDecoration: 'none' }}>
            ← {exam ? backLabel : topicTitle}
          </Link>
          <p className="eyebrow" style={{ margin: '24px 0 12px' }}>
            {topicTitle}
          </p>
          <h1 className="text-[32px] font-[500] mb-6" style={{ letterSpacing: '-0.02em' }}>
            {mockLabel}
          </h1>

          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              [String(total), 'questions'],
              [`${Math.round(duration / 60)} min`, 'chronométrées'],
              ['3', 'choix par question'],
            ].map(([v, l]) => (
              <div key={l} className="bg-[var(--bg-1)] border border-[var(--line)] rounded-[10px] p-4">
                <div className="text-[22px] font-[500] font-[var(--font-mono)]">{v}</div>
                <div className="text-[12px] text-[var(--fg-3)]">{l}</div>
              </div>
            ))}
          </div>

          <div className="bg-[var(--bg-1)] border border-[var(--line)] rounded-[12px] p-5 sm:p-6 mb-8">
            <h2 className="text-[15px] font-[500] mb-3">Readings couverts</h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[14px] text-[var(--fg-2)]" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {readings.map((r) => (
                <li key={r}>· {r}</li>
              ))}
            </ul>
            <h2 className="text-[15px] font-[500] mt-6 mb-3">Déroulement</h2>
            <ul className="text-[14px] text-[var(--fg-2)] space-y-1.5" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li>· Vous pouvez naviguer librement entre les questions et en marquer pour y revenir.</li>
              <li>· La correction et les explications s&apos;affichent à la fin, comme à l&apos;examen.</li>
              <li>· À la fin du temps, le mock est corrigé automatiquement.</li>
              <li>· Raccourcis : touches A, B, C pour répondre, flèches pour naviguer.</li>
              {!userId && <li>· Sans compte, votre score n&apos;est conservé que sur cet appareil.</li>}
            </ul>
          </div>

          <button
            type="button"
            onClick={start}
            className="bg-[var(--acc)] text-[var(--bg-0)] font-[500] text-[15px] px-8 min-h-[48px] rounded-[8px] hover:opacity-90 transition-opacity w-full sm:w-auto"
          >
            Commencer le mock
          </button>
        </div>
      </div>
    )
  }

  // ---------- Passage ----------
  if (phase === 'running') {
    const q = mock.questions[current]
    const lowTime = timeLeft <= 60
    return (
      <div className="min-h-screen bg-[var(--bg-0)] text-[var(--fg-0)]">
        <div
          className="sticky top-0 z-20 border-b border-[var(--line)]"
          style={{ background: 'color-mix(in srgb, var(--bg-0) 92%, transparent)', backdropFilter: 'blur(8px)' }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <span className="text-[13px] text-[var(--fg-2)] truncate">
              {mockLabel} · {answeredCount}/{total} répondues
            </span>
            <span
              className="font-[var(--font-mono)] text-[15px] tabular-nums"
              style={{ color: lowTime ? RED : 'var(--fg-0)' }}
              role="timer"
              aria-label={`Temps restant ${formatClock(timeLeft)}`}
            >
              {formatClock(timeLeft)}
            </span>
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="btn btn-ghost btn-sm"
              style={{ minHeight: '36px' }}
            >
              Terminer
            </button>
          </div>
          <div style={{ height: 2, background: 'var(--line)' }}>
            <div style={{ height: 2, width: `${(timeLeft / duration) * 100}%`, background: lowTime ? RED : 'var(--acc)', transition: 'width 1s linear' }} />
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          {/* Grille de navigation */}
          <nav aria-label="Questions" className="flex flex-wrap gap-2 mb-6">
            {mock.questions.map((_, i) => {
              const isCur = i === current
              const answered = !!answers[i]
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-current={isCur ? 'step' : undefined}
                  aria-label={`Question ${i + 1}${answered ? ', répondue' : ''}${flagged.has(i) ? ', marquée' : ''}`}
                  className="relative w-9 h-9 rounded-[7px] text-[12px] font-[var(--font-mono)] border transition-colors"
                  style={{
                    borderColor: isCur ? 'var(--acc)' : 'var(--line)',
                    background: answered ? 'var(--bg-2)' : 'transparent',
                    color: isCur ? 'var(--acc)' : answered ? 'var(--fg-0)' : 'var(--fg-3)',
                  }}
                >
                  {i + 1}
                  {flagged.has(i) && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full" style={{ background: '#e0a458' }} />
                  )}
                </button>
              )
            })}
          </nav>

          <article className="bg-[var(--bg-1)] border border-[var(--line)] rounded-[12px] p-5 sm:p-8">
            <QuestionBody q={q} index={current} />

            <div role="radiogroup" aria-label="Réponses" className="mt-6 space-y-3">
              {q.options.map((opt, i) => {
                const letter = LETTERS[i]
                const selected = answers[current] === letter
                return (
                  <button
                    key={letter}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => choose(letter)}
                    className="w-full flex items-start gap-3 text-left rounded-[10px] border p-4 transition-colors"
                    style={{
                      borderColor: selected ? 'var(--acc)' : 'var(--line)',
                      background: selected ? 'color-mix(in srgb, var(--acc) 10%, transparent)' : 'var(--bg-0)',
                    }}
                  >
                    <span
                      className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-[var(--font-mono)] border"
                      style={{
                        borderColor: selected ? 'var(--acc)' : 'var(--line)',
                        background: selected ? 'var(--acc)' : 'transparent',
                        color: selected ? 'var(--bg-0)' : 'var(--fg-2)',
                      }}
                    >
                      {letter}
                    </span>
                    <RichText text={opt} className="text-[15px] text-[var(--fg-0)] pt-0.5" />
                  </button>
                )
              })}
            </div>
          </article>

          <div className="flex items-center justify-between gap-2 mt-6 mock-nav">
            <button
              type="button"
              onClick={() => setCurrent((i) => Math.max(i - 1, 0))}
              disabled={current === 0}
              aria-label="Question précédente"
              className="btn btn-ghost btn-sm"
              style={{ opacity: current === 0 ? 0.4 : 1 }}
            >
              ← <span className="hidden sm:inline">Précédente</span>
            </button>
            <button
              type="button"
              onClick={() => toggleFlag(current)}
              className="btn btn-ghost btn-sm"
              aria-pressed={flagged.has(current)}
              style={{ color: flagged.has(current) ? '#e0a458' : undefined }}
            >
              {flagged.has(current) ? '★ Marquée' : '☆ Marquer'}
            </button>
            {current < total - 1 ? (
              <button type="button" onClick={() => setCurrent((i) => i + 1)} className="btn btn-ghost btn-sm">
                Suivante →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmSubmit(true)}
                className="btn btn-sm"
                style={{ background: 'var(--acc)', color: 'var(--bg-0)' }}
              >
                Terminer
              </button>
            )}
          </div>
        </div>

        {confirmSubmit && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ background: 'rgba(0,0,0,0.6)' }}
            onClick={() => setConfirmSubmit(false)}
          >
            <div
              className="bg-[var(--bg-1)] border border-[var(--line)] rounded-[12px] p-6 max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 id="confirm-title" className="text-[18px] font-[500] mb-2">
                Terminer le mock ?
              </h2>
              <p className="text-[14px] text-[var(--fg-2)] mb-6" style={{ lineHeight: 1.6 }}>
                {answeredCount < total
                  ? `${total - answeredCount} question${total - answeredCount > 1 ? 's' : ''} sans réponse ${total - answeredCount > 1 ? 'seront comptées' : 'sera comptée'} fausse${total - answeredCount > 1 ? 's' : ''}.`
                  : 'Toutes les questions ont une réponse.'}
                {flagged.size > 0 && ` ${flagged.size} question${flagged.size > 1 ? 's' : ''} marquée${flagged.size > 1 ? 's' : ''}.`}
              </p>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setConfirmSubmit(false)} className="btn btn-ghost btn-sm" autoFocus>
                  Continuer
                </button>
                <button type="button" onClick={finish} className="btn btn-sm" style={{ background: 'var(--acc)', color: 'var(--bg-0)' }}>
                  Voir la correction
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ---------- Correction ----------
  const correctCount = answers.filter((a, i) => a === mock.questions[i].answer).length
  const pct = Math.round((correctCount / total) * 100)
  const byReading = readings.map((r) => {
    const idx = mock.questions.map((q, i) => (q.reading === r ? i : -1)).filter((i) => i >= 0)
    return { reading: r, total: idx.length, correct: idx.filter((i) => answers[i] === mock.questions[i].answer).length }
  })
  const visible = mock.questions
    .map((q, i) => ({ q, i }))
    .filter(({ q, i }) =>
      filter === 'all' ? true : filter === 'wrong' ? answers[i] !== q.answer : flagged.has(i)
    )
  const scoreColor = pct >= 70 ? 'var(--acc)' : pct >= 50 ? '#e0a458' : RED

  return (
    <div className="min-h-screen bg-[var(--bg-0)] text-[var(--fg-0)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <p className="eyebrow" style={{ marginBottom: '12px' }}>
          {topicTitle} · {mockLabel}
        </p>
        <h1 className="text-[28px] font-[500] mb-6" style={{ letterSpacing: '-0.02em' }}>
          Correction
        </h1>

        <div className="grid sm:grid-cols-3 gap-3 mb-6">
          <div className="bg-[var(--bg-1)] border border-[var(--line)] rounded-[10px] p-5">
            <div className="text-[34px] font-[500] font-[var(--font-mono)]" style={{ color: scoreColor }}>
              {pct}%
            </div>
            <div className="text-[13px] text-[var(--fg-3)]">
              {correctCount} bonnes réponses sur {total}
            </div>
          </div>
          <div className="bg-[var(--bg-1)] border border-[var(--line)] rounded-[10px] p-5">
            <div className="text-[34px] font-[500] font-[var(--font-mono)]">{formatClock(timeUsed)}</div>
            <div className="text-[13px] text-[var(--fg-3)]">sur {Math.round(duration / 60)} min disponibles</div>
          </div>
          <div className="bg-[var(--bg-1)] border border-[var(--line)] rounded-[10px] p-5 flex flex-col justify-center gap-2">
            <button type="button" onClick={start} className="btn btn-sm" style={{ background: 'var(--acc)', color: 'var(--bg-0)' }}>
              Refaire ce mock
            </button>
            <Link href={backHref} className="btn btn-ghost btn-sm" style={{ justifyContent: 'center' }}>
              {backLabel}
            </Link>
          </div>
        </div>

        <section className="bg-[var(--bg-1)] border border-[var(--line)] rounded-[12px] p-5 sm:p-6 mb-8" aria-labelledby="by-reading">
          <h2 id="by-reading" className="text-[15px] font-[500] mb-4">
            Résultats par reading
          </h2>
          <div className="space-y-3">
            {byReading.map((r) => {
              const p = r.correct / r.total
              return (
                <div key={r.reading}>
                  <div className="flex justify-between text-[13px] mb-1 gap-3">
                    <span className="text-[var(--fg-1)]">{r.reading}</span>
                    <span className="font-[var(--font-mono)] text-[var(--fg-2)] shrink-0">
                      {r.correct}/{r.total}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--bg-2)] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${p * 100}%`, background: p >= 0.7 ? 'var(--acc)' : p >= 0.5 ? '#e0a458' : RED }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <div role="tablist" className="flex gap-1 mb-6 bg-[var(--bg-1)] border border-[var(--line)] rounded-[10px] p-1 overflow-x-auto">
          {(
            [
              ['all', `Toutes (${total})`],
              ['wrong', `Erreurs (${total - correctCount})`],
              ['flagged', `Marquées (${flagged.size})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              onClick={() => setFilter(key)}
              className="flex-1 shrink-0 whitespace-nowrap px-3 py-2 min-h-[40px] rounded-[7px] text-[13px] font-[500] transition-colors"
              style={{
                background: filter === key ? 'var(--bg-2)' : 'transparent',
                color: filter === key ? 'var(--fg-0)' : 'var(--fg-3)',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="text-[14px] text-[var(--fg-3)] text-center py-10">Aucune question dans cette sélection.</p>
        )}

        <div className="space-y-6">
          {visible.map(({ q, i }) => {
            const given = answers[i]
            const ok = given === q.answer
            return (
              <article key={q.id} className="bg-[var(--bg-1)] border border-[var(--line)] rounded-[12px] p-5 sm:p-8">
                <div className="flex justify-end mb-2">
                  <span
                    className="text-[11px] font-[var(--font-mono)] uppercase tracking-[0.06em] px-2 py-1 rounded-[6px]"
                    style={{
                      color: ok ? 'var(--acc)' : RED,
                      background: ok ? 'color-mix(in srgb, var(--acc) 12%, transparent)' : 'rgba(239,107,107,0.12)',
                    }}
                  >
                    {ok ? 'Correct' : given ? 'Incorrect' : 'Sans réponse'}
                  </span>
                </div>
                <QuestionBody q={q} index={i} />

                <ul className="mt-6 space-y-2" style={{ listStyle: 'none', padding: 0 }}>
                  {q.options.map((opt, oi) => {
                    const letter = LETTERS[oi]
                    const isAnswer = letter === q.answer
                    const isGiven = letter === given
                    const color = isAnswer ? 'var(--acc)' : isGiven ? RED : 'var(--line)'
                    return (
                      <li
                        key={letter}
                        className="flex items-start gap-3 rounded-[10px] border p-3"
                        style={{
                          borderColor: color,
                          background: isAnswer
                            ? 'color-mix(in srgb, var(--acc) 8%, transparent)'
                            : isGiven
                              ? 'rgba(239,107,107,0.08)'
                              : 'transparent',
                        }}
                      >
                        <span
                          className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-[var(--font-mono)] border"
                          style={{ borderColor: color, color: isAnswer ? 'var(--acc)' : isGiven ? RED : 'var(--fg-3)' }}
                        >
                          {letter}
                        </span>
                        <RichText text={opt} className="text-[14px] text-[var(--fg-1)] pt-0.5 flex-1" />
                        {isGiven && (
                          <span className="text-[11px] text-[var(--fg-3)] shrink-0 pt-1">Votre réponse</span>
                        )}
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-6 pt-5 border-t border-[var(--line)]">
                  <h3 className="text-[13px] font-[500] text-[var(--acc)] mb-3">Explication</h3>
                  <RichText text={q.explanation} className="text-[14px] text-[var(--fg-1)] leading-[1.7]" />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
