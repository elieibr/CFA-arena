'use client'

import { useEffect, useMemo, useState } from 'react'
import { createBrowserClient } from '@supabase/ssr'
import { loadMockScores, type MockScores } from '@/lib/mock-scores'

export type TopicProgress = { attempted: number; correct: number }

// État de l'utilisateur pour l'espace d'entraînement : connexion, Pro,
// progression de la pratique libre par matière et scores des mocks.
export function usePracticeState() {
  const supabase = useMemo(
    () => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!),
    []
  )
  const [loaded, setLoaded] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)
  const [isPro, setIsPro] = useState(false)
  const [progress, setProgress] = useState<Record<string, TopicProgress>>({})
  const [scores, setScores] = useState<MockScores>({})

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const { data } = await supabase.auth.getUser()
      const user = data.user
      if (user) {
        const [{ data: profile }, { data: rows }] = await Promise.all([
          supabase.from('profiles').select('is_pro').eq('id', user.id).maybeSingle(),
          supabase.from('user_topic_progress').select('topic_id, questions_attempted, questions_correct').eq('user_id', user.id),
        ])
        if (cancelled) return
        setUserId(user.id)
        setIsPro(!!(profile as { is_pro?: boolean } | null)?.is_pro)
        const map: Record<string, TopicProgress> = {}
        for (const r of (rows ?? []) as { topic_id: string; questions_attempted: number | null; questions_correct: number | null }[]) {
          map[r.topic_id] = { attempted: r.questions_attempted ?? 0, correct: r.questions_correct ?? 0 }
        }
        setProgress(map)
      }
      const s = await loadMockScores(supabase, user?.id ?? null)
      if (cancelled) return
      setScores(s)
      setLoaded(true)
    })()
    return () => {
      cancelled = true
    }
  }, [supabase])

  return { loaded, userId, isPro, progress, scores }
}

export function scoreColor(pct: number) {
  if (pct >= 70) return 'var(--acc)'
  if (pct >= 50) return '#e0a458'
  return '#ef6b6b'
}
