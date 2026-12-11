'use client'

import Link from 'next/link'
import { MOCK_IDS, SECONDS_PER_QUESTION } from '@/data/mocks/types-public'
import type { TopicSummary } from '@/lib/practice-data'
import { readingsSummary, scoreKey } from '@/lib/mock-scores'
import { FREE_ACCESS, FREE_QUESTION_LIMIT } from '@/lib/access'
import { scoreColor, usePracticeState } from './usePracticeState'


function SectionTitle({ id, step, title, sub }: { id: string; step: string; title: string; sub: string }) {
  return (
    <div className="mb-4">
      <div className="text-[11px] font-[var(--font-mono)] uppercase tracking-[0.06em] text-[var(--acc)] mb-1">{step}</div>
      <h2 id={id} className="text-[19px] font-[500]">
        {title}
      </h2>
      <p className="text-[13px] text-[var(--fg-3)] mt-1">{sub}</p>
    </div>
  )
}

export default function PracticeTopic({ topic }: { topic: TopicSummary }) {
  const { loaded, userId, isPro, progress, scores } = usePracticeState()
  const p = progress[topic.id]
  const accuracy = p && p.attempted > 0 ? Math.round((p.correct / p.attempted) * 100) : null
  const done = p ? Math.min(p.attempted, topic.bankCount) : 0
  const readings = readingsSummary(scores, topic.id)
  const mockScores = topic.mocks
    .map((m) => ({ id: m.id, s: scores[scoreKey(topic.id, m.id)] }))
    .filter((m) => m.s)

  const card = 'bg-[var(--bg-1)] border border-[var(--line)] rounded-[12px] p-5 sm:p-6'

  return (
    <div className="min-h-screen bg-[var(--bg-0)] text-[var(--fg-0)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <Link href="/practice" className="text-[13px] text-[var(--fg-3)] hover:text-[var(--acc)]" style={{ textDecoration: 'none' }}>
          ← Toutes les matières
        </Link>

        <div className="flex items-end justify-between gap-4 flex-wrap mt-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-[var(--font-mono)] text-[11px] text-[var(--acc)] bg-[var(--bg-1)] border border-[var(--line)] rounded-[6px] px-2 py-1">
                {topic.code}
              </span>
              <span className="text-[13px] text-[var(--fg-3)]">{topic.titleEn}</span>
            </div>
            <h1 className="text-[32px] font-[500]" style={{ letterSpacing: '-0.02em' }}>
              {topic.titleFr}
            </h1>
            <p className="text-[14px] text-[var(--fg-2)] mt-2">{topic.description}</p>
          </div>
          <Link href={`/courses/${topic.id}`} className="btn btn-ghost btn-sm">
            Fiche de cours et formules
          </Link>
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
          <div className="space-y-6">
            {/* 1. Pratique libre */}
            <section className={card} aria-labelledby="practice-title">
              <SectionTitle
                id="practice-title"
                step="Mode 1"
                title="Pratique libre"
                sub="Question par question, correction et explication immédiates. Votre position est sauvegardée."
              />
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="text-[13px] text-[var(--fg-2)]">
                  <span className="font-[var(--font-mono)] text-[var(--fg-0)]">{topic.bankCount}</span> questions
                  {userId && p && (
                    <>
                      {' '}
                      · <span className="font-[var(--font-mono)] text-[var(--fg-0)]">{done}</span> faites
                    </>
                  )}
                  {loaded && userId && !isPro && !FREE_ACCESS && (
                    <span className="block text-[12px] text-[var(--fg-3)] mt-1">
                      Compte gratuit : {FREE_QUESTION_LIMIT} questions offertes, toutes matières confondues.
                    </span>
                  )}
                </div>
                <Link
                  href={userId || !loaded ? `/quiz?topic=${topic.id}` : '/signup'}
                  className="btn btn-sm"
                  style={{ background: 'var(--acc)', color: 'var(--bg-0)', minHeight: '40px' }}
                >
                  {!loaded || userId ? (p && p.attempted > 0 ? 'Reprendre' : 'Commencer') : 'Créer un compte pour commencer'}
                </Link>
              </div>
              {userId && p && (
                <div className="h-1.5 rounded-full bg-[var(--bg-2)] overflow-hidden mt-4" aria-hidden="true">
                  <div className="h-full rounded-full bg-[var(--acc)]" style={{ width: `${(done / Math.max(topic.bankCount, 1)) * 100}%` }} />
                </div>
              )}
            </section>

            {/* 2. Mocks */}
            <section className={card} aria-labelledby="mocks-title">
              <SectionTitle
                id="mocks-title"
                step="Mode 2"
                title="Mocks chronométrés"
                sub="1 min 30 par question comme à l'examen, graphiques et tableaux, correction détaillée à la fin."
              />
              {topic.mocks.length === 0 ? (
                <p className="text-[13px] text-[var(--fg-3)]">Les mocks de cette matière arrivent bientôt.</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {MOCK_IDS.map((id) => {
                    const mock = topic.mocks.find((m) => m.id === id)
                    const score = scores[scoreKey(topic.id, id)]
                    const locked = !!mock && !mock.free && !isPro
                    const base = 'block rounded-[10px] border p-4 min-h-[96px] bg-[var(--bg-0)] border-[var(--line)] transition-colors'
                    const inner = (
                      <>
                        <div className="flex items-center justify-between gap-x-2 flex-wrap mb-2">
                          <span className="text-[15px] font-[500] whitespace-nowrap">Mock {id}</span>
                          {mock?.free && !FREE_ACCESS && (
                            <span className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.06em] text-[var(--acc)]">Gratuit</span>
                          )}
                          {locked && (
                            <span className="text-[10px] font-[var(--font-mono)] uppercase tracking-[0.06em] text-[var(--fg-3)]">Pro</span>
                          )}
                        </div>
                        <p className="text-[12px] text-[var(--fg-3)] font-[var(--font-mono)]">
                          {mock ? `${mock.count} q · ${Math.round((mock.count * SECONDS_PER_QUESTION) / 60)} min` : 'À venir'}
                        </p>
                        {score && (
                          <p className="text-[12px] mt-2" style={{ color: scoreColor(score.best) }}>
                            Meilleur : {score.best}%
                          </p>
                        )}
                      </>
                    )
                    if (!mock) {
                      return (
                        <div key={id} className={base} style={{ opacity: 0.45 }}>
                          {inner}
                        </div>
                      )
                    }
                    return (
                      <Link
                        key={id}
                        href={locked ? '/subscription' : `/practice/${topic.id}/mocks/${id}`}
                        className={`${base} hover:border-[var(--acc)]`}
                        style={{ color: 'inherit', textDecoration: 'none' }}
                      >
                        {inner}
                      </Link>
                    )
                  })}
                </div>
              )}
            </section>
          </div>

          {/* 3. Progression */}
          <aside className={card} aria-labelledby="progress-title">
            <h2 id="progress-title" className="text-[17px] font-[500] mb-4">
              Votre progression
            </h2>

            <dl className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-[var(--bg-0)] border border-[var(--line)] rounded-[10px] p-3">
                <dt className="text-[11px] text-[var(--fg-3)]">Réussite en pratique</dt>
                <dd className="text-[22px] font-[500] font-[var(--font-mono)] mt-1" style={{ color: accuracy !== null ? scoreColor(accuracy) : 'var(--fg-3)' }}>
                  {accuracy !== null ? `${accuracy}%` : '—'}
                </dd>
              </div>
              <div className="bg-[var(--bg-0)] border border-[var(--line)] rounded-[10px] p-3">
                <dt className="text-[11px] text-[var(--fg-3)]">Mocks terminés</dt>
                <dd className="text-[22px] font-[500] font-[var(--font-mono)] mt-1">
                  {mockScores.length}/{topic.mocks.length || 4}
                </dd>
              </div>
            </dl>

            {mockScores.length > 0 && (
              <div className="mb-6">
                <h3 className="text-[13px] font-[500] text-[var(--fg-2)] mb-2">Scores des mocks</h3>
                <ul className="space-y-1.5 text-[13px]" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {mockScores.map(({ id, s }) => (
                    <li key={id} className="flex justify-between">
                      <span>Mock {id}</span>
                      <span className="font-[var(--font-mono)]">
                        <span style={{ color: scoreColor(s!.best) }}>{s!.best}%</span>
                        <span className="text-[var(--fg-3)]">
                          {' '}
                          · {s!.attempts} tentative{s!.attempts > 1 ? 's' : ''}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <h3 className="text-[13px] font-[500] text-[var(--fg-2)] mb-3">Readings à retravailler</h3>
            {readings.length === 0 ? (
              <p className="text-[13px] text-[var(--fg-3)]" style={{ lineHeight: 1.6 }}>
                Passez un mock pour voir vos résultats par reading. Les questions ratées sont ajoutées à vos révisions.
              </p>
            ) : (
              <div className="space-y-3">
                {readings.slice(0, 6).map((r) => (
                  <div key={r.reading}>
                    <div className="flex justify-between gap-3 text-[12px] mb-1">
                      <span className="text-[var(--fg-1)]">{r.reading}</span>
                      <span className="font-[var(--font-mono)] text-[var(--fg-2)] shrink-0">
                        {r.correct}/{r.total}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-2)] overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${r.pct * 100}%`, background: scoreColor(r.pct * 100) }} />
                    </div>
                  </div>
                ))}
                {userId && (
                  <Link href="/review" className="inline-block text-[13px] text-[var(--acc)] mt-2">
                    Réviser mes erreurs →
                  </Link>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
