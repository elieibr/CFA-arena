'use client'

import Link from 'next/link'
import { FREE_ACCESS } from '@/lib/access'
import type { TopicSummary } from '@/lib/practice-data'
import { scoreKey } from '@/lib/mock-scores'
import { scoreColor, usePracticeState } from './usePracticeState'

export default function PracticeHub({ topics }: { topics: TopicSummary[] }) {
  const { loaded, userId, progress, scores } = usePracticeState()
  const totalQuestions = topics.reduce((n, t) => n + t.bankCount, 0)
  const totalMocks = topics.reduce((n, t) => n + t.mocks.length, 0)

  return (
    <div className="min-h-screen bg-[var(--bg-0)] text-[var(--fg-0)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <p className="eyebrow" style={{ marginBottom: '12px' }}>
          S&apos;entraîner
        </p>
        <h1 className="text-[32px] font-[500] mb-3" style={{ letterSpacing: '-0.02em' }}>
          Choisissez une matière
        </h1>
        <p className="text-[15px] text-[var(--fg-2)] max-w-2xl mb-8" style={{ lineHeight: 1.6 }}>
          Pour chaque matière : la pratique libre question par question ({totalQuestions} questions au total), des mocks
          chronométrés avec graphiques et tableaux ({totalMocks} disponibles), et votre progression au même endroit.
        </p>

        {loaded && !userId && (
          <p className="text-[13px] text-[var(--fg-2)] bg-[var(--bg-1)] border border-[var(--line)] rounded-[10px] px-4 py-3 mb-6">
            {FREE_ACCESS
              ? 'Tout est gratuit pendant la phase de test, et les mocks sont accessibles sans compte.'
              : 'Le mock A de chaque matière est accessible sans compte.'}{' '}
            <Link href="/signup" className="text-[var(--acc)]">
              Créez un compte gratuit
            </Link>{' '}
            pour la pratique libre et le suivi de votre progression.
          </p>
        )}

        <Link
          href="/exam"
          className="flex items-center justify-between gap-4 flex-wrap bg-[var(--bg-1)] border border-[var(--line)] rounded-[12px] p-5 sm:p-6 mb-6 hover:border-[var(--acc)] transition-colors"
          style={{ color: 'inherit', textDecoration: 'none' }}
        >
          <div>
            <div className="text-[11px] font-[var(--font-mono)] uppercase tracking-[0.06em] text-[var(--acc)] mb-1">
              Toutes les matières
            </div>
            <div className="text-[18px] font-[500]">Examen blanc complet</div>
            <div className="text-[13px] text-[var(--fg-3)] mt-1">180 questions · 4 h 30 · pondération de l&apos;examen réel</div>
          </div>
          <span className="text-[14px] text-[var(--acc)] font-[500]">Lancer →</span>
        </Link>

        <div className="grid sm:grid-cols-2 gap-4">
          {topics.map((t) => {
            const p = progress[t.id]
            const done = p ? Math.min(p.attempted / Math.max(t.bankCount, 1), 1) : 0
            const accuracy = p && p.attempted > 0 ? Math.round((p.correct / p.attempted) * 100) : null
            const best = t.mocks
              .map((m) => scores[scoreKey(t.id, m.id)]?.best)
              .filter((v): v is number => v !== undefined)
            const bestMock = best.length ? Math.max(...best) : null
            return (
              <Link
                key={t.id}
                href={`/practice/${t.id}`}
                className="block bg-[var(--bg-1)] border border-[var(--line)] rounded-[12px] p-5 hover:border-[var(--acc)] transition-colors"
                style={{ color: 'inherit', textDecoration: 'none' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-[var(--font-mono)] text-[11px] text-[var(--acc)] bg-[var(--bg-2)] border border-[var(--line)] rounded-[6px] px-2 py-1">
                    {t.code}
                  </span>
                  <span className="text-[16px] font-[500]">{t.titleFr}</span>
                </div>
                <div className="flex gap-4 flex-wrap text-[12px] text-[var(--fg-3)] font-[var(--font-mono)] mb-4">
                  <span>{t.bankCount} questions</span>
                  <span>{t.mocks.length ? `${t.mocks.length} mocks` : 'Mocks bientôt'}</span>
                </div>
                {userId && (
                  <div className="h-1.5 rounded-full bg-[var(--bg-2)] overflow-hidden mb-2" aria-hidden="true">
                    <div className="h-full rounded-full bg-[var(--acc)]" style={{ width: `${done * 100}%` }} />
                  </div>
                )}
                <div className="flex justify-between gap-3 text-[12px] text-[var(--fg-3)]">
                  <span>
                    {!userId
                      ? t.mocks.some((m) => m.free) && !FREE_ACCESS
                        ? 'Mock A gratuit'
                        : ''
                      : p
                        ? `${p.attempted}/${t.bankCount} faites${accuracy !== null ? ` · ${accuracy}% de réussite` : ''}`
                        : 'Pas encore commencé'}
                  </span>
                  {bestMock !== null && <span style={{ color: scoreColor(bestMock) }}>Mock : {bestMock}%</span>}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
