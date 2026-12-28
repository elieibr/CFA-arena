import type { SupabaseClient } from '@supabase/supabase-js'

// Percentile par matière, calculé côté base par la RPC `get_my_topic_percentiles`
// (supabase/migrations/topic_percentiles.sql). La fonction ne renvoie que les données de
// l'utilisateur connecté.

export const MIN_ANSWERS = 30

export type TopicPercentile = {
  topicId: string
  answered: number
  topPercent: number | null
  status: 'ok' | 'not_enough_answers' | 'not_enough_peers'
}

export type TopicPercentiles = Record<string, TopicPercentile>

type Row = { topic_id: string; answered: number; top_percent: number | null; status: TopicPercentile['status'] }

export async function loadTopicPercentiles(supabase: SupabaseClient): Promise<TopicPercentiles> {
  const { data, error } = await supabase.rpc('get_my_topic_percentiles')
  // Migration pas encore exécutée ou erreur réseau : on n'affiche simplement rien.
  if (error || !data) return {}
  const out: TopicPercentiles = {}
  for (const r of data as Row[]) {
    out[r.topic_id] = { topicId: r.topic_id, answered: r.answered, topPercent: r.top_percent, status: r.status }
  }
  return out
}

// Texte affiché pour une matière, ou null s'il n'y a rien à dire (aucune réponse).
export function percentileText(p: TopicPercentile | undefined, topicTitle: string): string | null {
  if (!p) return null
  if (p.status === 'ok' && p.topPercent !== null) {
    return `Top ${p.topPercent} % des utilisateurs de CharterPath en ${topicTitle}`
  }
  if (p.status === 'not_enough_answers') {
    const left = MIN_ANSWERS - p.answered
    return `Encore ${left} question${left > 1 ? 's' : ''} pour te situer`
  }
  return 'Pas assez de candidats pour te situer'
}
