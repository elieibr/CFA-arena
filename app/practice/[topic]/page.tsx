import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PracticeTopic from '@/components/practice/PracticeTopic'
import { topicSummary } from '@/lib/practice-data'

type Params = { topic: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { topic } = await params
  const t = topicSummary(topic)
  return { title: t ? `S'entraîner · ${t.titleFr}` : "S'entraîner" }
}

export default async function PracticeTopicPage({ params }: { params: Promise<Params> }) {
  const { topic } = await params
  const summary = topicSummary(topic)
  if (!summary) notFound()
  return <PracticeTopic topic={summary} />
}
