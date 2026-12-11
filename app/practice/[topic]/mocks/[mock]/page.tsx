import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { curriculum } from '@/data/curriculum'
import { getMock, isFreeMock } from '@/data/mocks'
import { createClient } from '@/lib/supabase/server'
import MockRunner from '@/components/mock/MockRunner'

type Params = { topic: string; mock: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { topic, mock } = await params
  const t = curriculum.find((c) => c.id === topic)
  return { title: t ? `Mock ${mock.toUpperCase()} · ${t.titleFr}` : 'Mock' }
}

// Composant serveur : les questions d'un mock Pro ne sont envoyées au navigateur
// qu'après vérification de l'abonnement.
export default async function MockPage({ params }: { params: Promise<Params> }) {
  const { topic, mock: mockId } = await params
  const mock = getMock(topic, mockId)
  const topicInfo = curriculum.find((c) => c.id === topic)
  if (!mock || !topicInfo) notFound()

  if (!isFreeMock(mock.id)) {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) redirect('/login')
    const { data } = await supabase.from('profiles').select('is_pro').eq('id', user.id).maybeSingle()
    const isPro = !!(data as { is_pro: boolean | null } | null)?.is_pro
    if (!isPro) {
      return (
        <div className="min-h-screen bg-[var(--bg-0)] text-[var(--fg-0)] flex items-center justify-center px-4">
          <div className="max-w-md text-center bg-[var(--bg-1)] border border-[var(--line)] rounded-[12px] p-8">
            <p className="eyebrow" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              Mock {mock.id} · Pro
            </p>
            <h1 className="text-[22px] font-[500] mb-3">Ce mock est réservé aux membres Pro</h1>
            <p className="text-[14px] text-[var(--fg-2)] mb-6" style={{ lineHeight: 1.6 }}>
              Le mock A de chaque matière est gratuit. Passez Pro pour débloquer les mocks B, C et D.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/subscription" className="btn btn-sm" style={{ background: 'var(--acc)', color: 'var(--bg-0)' }}>
                Passer Pro
              </Link>
              <Link href={`/practice/${topic}`} className="btn btn-ghost btn-sm">
                Retour à la matière
              </Link>
            </div>
          </div>
        </div>
      )
    }
  }

  return <MockRunner mock={mock} topicTitle={topicInfo.titleEn} />
}
