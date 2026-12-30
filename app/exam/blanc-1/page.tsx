import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { curriculum } from '@/data/curriculum'
import { examBlanc1 } from '@/data/exams/exam-blanc-1'
import { createClient } from '@/lib/supabase/server'
import MockRunner from '@/components/mock/MockRunner'

export const metadata: Metadata = { title: 'Examen blanc 1 · 180 questions' }

// Examen fixe de 180 questions (mêmes questions pour tous), corrigé avec explications.
export default async function ExamBlanc1Page() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const topicIdByReading = Object.fromEntries(curriculum.map((t) => [t.titleEn, t.id]))
  return (
    <MockRunner
      mock={examBlanc1}
      topicTitle="Examen blanc"
      exam={{ label: 'Examen blanc 1', backHref: '/exam', backLabel: "Retour aux examens blancs", topicIdByReading }}
    />
  )
}
