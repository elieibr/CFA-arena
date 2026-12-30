import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { curriculum } from '@/data/curriculum'
import { practiceExam2 } from '@/data/exams/exam-blanc-2'
import { createClient } from '@/lib/supabase/server'
import MockRunner from '@/components/mock/MockRunner'

export const metadata: Metadata = { title: 'Practice Exam 2 · 180 questions' }

// Examen fixe de 180 questions (mêmes questions pour tous), corrigé avec explications.
export default async function PracticeExam2Page() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const topicIdByReading = Object.fromEntries(curriculum.map((t) => [t.titleEn, t.id]))
  return (
    <MockRunner
      mock={practiceExam2}
      topicTitle="Full-length exam"
      exam={{ label: 'Practice Exam 2', backHref: '/exam', backLabel: "Retour à l'examen blanc", topicIdByReading }}
    />
  )
}
