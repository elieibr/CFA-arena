import type { Metadata } from 'next'
import PracticeHub from '@/components/practice/PracticeHub'
import { allTopicSummaries } from '@/lib/practice-data'

export const metadata: Metadata = {
  title: "S'entraîner",
  description: 'Pratique libre, mocks chronométrés et examen blanc CFA Level I, par matière.',
}

export default function PracticePage() {
  return <PracticeHub topics={allTopicSummaries()} />
}
