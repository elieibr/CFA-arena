'use client'

import { useState, useEffect } from 'react'
import { createBrowserClient } from '@supabase/ssr'
import { curriculum, type Topic } from '@/data/curriculum'
import type { ProfileRow, TopicProgressRow } from '@/lib/types'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { loadTopicPercentiles, percentileText, type TopicPercentiles } from '@/lib/percentile'

export default function DashboardPage() {
  const [profile, setProfile] = useState<ProfileRow | null>(null)
  const [topicProgress, setTopicProgress] = useState<TopicProgressRow[]>([])
  const [totalHours, setTotalHours] = useState(0)
  const [loading, setLoading] = useState(true)
  const [percentiles, setPercentiles] = useState<TopicPercentiles>({})
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const router = useRouter()

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  async function loadData() {
    // loading vaut déjà true au montage

    // Get current user
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }

    // Get user profile
    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle()

    if (profileError) console.error('Error fetching profile:', profileError.message)

    setProfile(profileData)

    // Get topic progress
    const { data: progressData, error: progressError } = await supabase
      .from('user_topic_progress')
      .select('topic_id, questions_attempted, questions_correct')
      .eq('user_id', user.id)

    if (progressError) console.error('Error fetching progress:', progressError.message)

    setTopicProgress(progressData || [])

    // Get total time from question_history
    const { data: timeData, error: timeError } = await supabase
      .from('question_history')
      .select('time_spent')
      .eq('user_id', user.id)

    if (timeError) {
      console.error('Error fetching time:', timeError.message)
    } else {
      const totalSeconds = (timeData || []).reduce((sum, record) => sum + (record.time_spent || 0), 0)
      setTotalHours(totalSeconds) // Store total seconds, not hours
    }

    setPercentiles(await loadTopicPercentiles(supabase))

    // Retour de Stripe après paiement (success_url = /dashboard?success=true)
    if (new URLSearchParams(window.location.search).get('success') === 'true') {
      setPaymentSuccess(true)
      window.history.replaceState(null, '', '/dashboard')
    }

    setLoading(false)
  }

  useEffect(() => {
    // Les setState de loadData() ont lieu après un await (pas de rendu en cascade)
    const run = async () => { await loadData() }
    run()

    // Reload data when window gets focus (after returning from quiz)
    const handleFocus = () => {
      loadData()
    }
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl">Chargement...</div>
      </div>
    )
  }

  // Calculate global stats from ALL topics
  const totalQuestions = topicProgress.reduce((sum, t) => sum + (t.questions_attempted || 0), 0)
  const totalCorrect = topicProgress.reduce((sum, t) => sum + (t.questions_correct || 0), 0)

  // Global success rate (precision globale)
  const globalPrecision = totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0

  // Active topics count (topics where questions_attempted > 0)
  const activeTopicsCount = topicProgress.filter(t => (t.questions_attempted || 0) > 0).length

  // Format time display (totalHours is actually total seconds)
  const formatTime = (seconds: number) => {
    if (seconds === 0) return '0s'

    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`
    } else {
      return `${secs}s`
    }
  }

  // Map topic to color (from CFA_Prep.html)
  const getTopicColor = (topicId: string) => {
    const colorMap: { [key: string]: string } = {
      'quantitative-methods': 'oklch(0.78 0.16 145)',
      'economics': 'oklch(0.74 0.10 255)',
      'financial-statement-analysis': 'oklch(0.78 0.14 75)',
      'corporate-issuers': 'oklch(0.78 0.16 145)',
      'equity-investments': 'oklch(0.74 0.10 255)',
      'fixed-income': 'oklch(0.78 0.14 75)',
      'derivatives': 'oklch(0.78 0.16 145)',
      'alternative-investments': 'oklch(0.74 0.10 255)',
      'portfolio-management': 'oklch(0.78 0.14 75)',
      'ethical-standards': 'oklch(0.78 0.16 145)'
    }
    return colorMap[topicId] || 'oklch(0.78 0.16 145)'
  }

  // Topic icons (SVG paths from CFA_Prep.html)
  const getTopicIcon = (topicId: string) => {
    const iconMap: { [key: string]: string } = {
      'quantitative-methods': '<path d="M3 14h10M3 11l3-4 3 2 4-6" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      'economics': '<path d="M2 13h12M4 13V8m3 5V5m3 8V9m3 4V3" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
      'financial-statement-analysis': '<rect x="3" y="2" width="10" height="12" rx="1" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M5 5h6M5 8h6M5 11h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
      'corporate-issuers': '<path d="M2 14h12M4 14V6l4-3 4 3v8M7 10h2M7 13h2" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      'equity-investments': '<path d="M8 2v12M3 7l5-5 5 5M3 11l5 3 5-3" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      'fixed-income': '<path d="M2 8c2-3 4-3 6 0s4 3 6 0" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="8" cy="8" r="0.8" fill="currentColor"/>',
      'derivatives': '<path d="M3 13L13 3M3 3l3 3M10 10l3 3" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
      'alternative-investments': '<path d="M8 2L2 6v6l6 4 6-4V6z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/><path d="M2 6l6 4 6-4M8 10v6" stroke="currentColor" stroke-width="1.5" fill="none"/>',
      'portfolio-management': '<circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M8 2v6l4 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
      'ethical-standards': '<path d="M8 2L3 4v4c0 3 2 5 5 6 3-1 5-3 5-6V4z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/><path d="M6 8l1.5 1.5L10 7" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    }
    return iconMap[topicId] || iconMap['ethical-standards']
  }

  // Get difficulty level
  const getDifficultyLevel = (topic: Topic) => {
    if (topic.difficultyMultiplier >= 1.3) return { level: 'adv', label: 'Avancé' }
    if (topic.difficultyMultiplier >= 1.1) return { level: 'int', label: 'Intermédiaire' }
    return { level: 'beg', label: 'Débutant' }
  }

  // Get status text
  const getStatusText = (pct: number) => {
    if (pct === 0) return 'Pas démarré'
    if (pct > 80) return 'Quasi maîtrisé'
    if (pct > 50) return 'En progression'
    return 'À renforcer'
  }

  return (
    <div className="page" style={{ width: '100%', maxWidth: '100vw', overflowX: 'hidden', boxSizing: 'border-box' }}>
      {/* Hero Section */}
      <section className="hero" style={{ width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}>
        <div className="wrap" style={{ width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}>
          {paymentSuccess && (
            <div
              role="status"
              style={{ marginBottom: '24px', padding: '14px 18px', borderRadius: '10px', border: '1px solid var(--acc)', background: 'rgba(0, 224, 198, 0.08)', color: 'var(--fg-0)', fontSize: '14px', lineHeight: 1.6 }}
            >
              <strong style={{ color: 'var(--acc)' }}>Paiement confirmé, bienvenue dans CharterPath Pro.</strong>{' '}
              Votre accès illimité s&apos;active dans quelques secondes ; si ce n&apos;est pas le cas, rechargez la page.
            </div>
          )}
          <div className="hero-grid">
            {/* Left: Main Content */}
            <div>
              <div className="eyebrow">Tableau de bord · CFA Level 1</div>
              <h1 className="hero-title" style={{ fontWeight: 700, color: '#e6ecf3' }}>
                Reprenez là où vous vous êtes <span style={{ color: '#00e0c6' }}>arrêté</span>.
              </h1>
              <p className="hero-sub">
                Plus de 650 questions, 10 matières, une progression sauvegardée à chaque réponse. La régularité fait la différence.
              </p>
              <div className="hero-cta">
                <Link
                  href="/practice"
                  className="btn"
                  style={{
                    background: 'transparent',
                    border: '1px solid #00e0c6',
                    color: '#00e0c6',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#00e0c6'
                    e.currentTarget.style.color = '#07090c'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.color = '#00e0c6'
                  }}
                >
                  {totalQuestions > 0 ? "Reprendre l'entraînement" : "Commencer l'entraînement"} <span className="btn-arrow"></span>
                </Link>
                <a href="#subjects" className="btn btn-ghost">
                  Voir les matières
                </a>
              </div>
            </div>

            {/* Right: Progress Card */}
            <div className="progress-card">
              <div className="pc-head">
                <span className="pc-title">Progression globale</span>
                <span className="pc-date">{new Date().toLocaleDateString('fr-FR')}</span>
              </div>
              <div className="pc-big">
                <div className="pc-percent">{globalPrecision.toFixed(0)}<span className="pct-sym">%</span></div>
                <div className="pc-delta">+ 0% / 7j</div>
              </div>
              <div className="pc-label">{activeTopicsCount} / 10 matières actives</div>
              <div className="pc-bar">
                <div className="pc-bar-fill" style={{ width: `${Math.min(globalPrecision, 100)}%` }}></div>
              </div>
              <div className="pc-meta">
                <div className="pc-meta-item">
                  <div className="label">Temps</div>
                  <div className="value" style={{ fontSize: '16px' }}>{formatTime(totalHours)}</div>
                </div>
                <div className="pc-meta-item">
                  <div className="label">Précision</div>
                  <div className="value">{globalPrecision.toFixed(0)}%</div>
                </div>
                <div className="pc-meta-item">
                  <div className="label">Streak</div>
                  <div className="value">{profile?.current_streak || 0}<span style={{ color: 'var(--fg-3)', fontSize: '13px' }}>j</span></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="block" id="subjects" style={{ width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}>
        <div className="wrap" style={{ width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}>
          <div className="block-head">
            <div className="left">
              <h2>10 matières · pondération CFA Institute</h2>
              <p>Cliquez une carte pour réviser. Les pondérations reflètent le poids de chaque matière à l&apos;examen.</p>
            </div>
          </div>

          <div className="subjects-grid">
            {curriculum.map((topic) => {
              const progress = topicProgress.find((p) => p.topic_id === topic.id)
              const attempted = progress?.questions_attempted || 0
              const correct = progress?.questions_correct || 0
              const pct = attempted > 0 ? (correct / attempted) * 100 : 0
              const difficulty = getDifficultyLevel(topic)
              const percentileLine = percentileText(percentiles[topic.id], topic.titleEn)

              return (
                <div
                  key={topic.id}
                  className="subj"
                  onClick={() => router.push(`/practice/${topic.id}`)}
                  style={{ '--subj-color': getTopicColor(topic.id) } as React.CSSProperties}
                >
                  <div className="subj-row1">
                    <div className="subj-icon">
                      <svg viewBox="0 0 16 16" dangerouslySetInnerHTML={{ __html: getTopicIcon(topic.id) }} />
                    </div>
                    <div className="subj-weight">{(topic.weight * 100).toFixed(0)}%</div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <h3 className="subj-name">{topic.titleEn}</h3>
                    </div>
                    <div className="subj-readings">{topic.titleFr}</div>
                  </div>
                  <div className="subj-progress">
                    <div className="subj-prog-row">
                      <span className="subj-pct">{pct.toFixed(0)}<span className="sym">%</span></span>
                      <span className={`badge badge-${difficulty.level}`}>{difficulty.label}</span>
                    </div>
                    <div className="subj-bar">
                      <div className="subj-bar-fill" style={{ width: `${Math.min(pct, 100)}%` }}></div>
                    </div>
                    {percentileLine && (
                      <div
                        style={{
                          marginTop: '10px',
                          fontSize: '12px',
                          lineHeight: 1.4,
                          color: percentiles[topic.id]?.status === 'ok' ? 'var(--acc)' : 'var(--fg-3)',
                        }}
                      >
                        {percentileLine}
                      </div>
                    )}
                  </div>
                  <div className="subj-foot">
                    <span style={{ fontSize: '12px', color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>
                      {getStatusText(pct)}
                    </span>
                    <span className="subj-cta">Réviser <span className="arr"></span></span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
