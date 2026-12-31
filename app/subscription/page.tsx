'use client'

import { useState, useEffect } from 'react'
import { createBrowserClient } from '@supabase/ssr'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { CONTACT_EMAIL } from '@/components/legal/PrivacyContent'
import { FREE_ACCESS } from '@/lib/access'
import type { ProfileRow } from '@/lib/types'

export default function SubscriptionPage() {
  const [profile, setProfile] = useState<ProfileRow | null>(null)
  const [loading, setLoading] = useState(true)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [subInfo, setSubInfo] = useState<{ renewsAt: string | null; cancelAtPeriodEnd: boolean; amount: number | null; currency: string | null } | null>(null)
  const [portalLoading, setPortalLoading] = useState(false)
  const [portalError, setPortalError] = useState<string | null>(null)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)
  const router = useRouter()

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  async function loadProfile() {
    // loading vaut déjà true au montage

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }

    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle()

    setProfile(profileData)
    setLoading(false)

    // Détails de l'abonnement (date de renouvellement) pour les comptes Pro
    if (profileData?.is_pro) {
      try {
        const res = await fetch('/api/stripe/subscription')
        if (res.ok) setSubInfo(await res.json())
      } catch (error) {
        console.error('Subscription info error:', error)
      }
    }
  }

  useEffect(() => {
    // Les setState de loadProfile() ont lieu après un await (pas de rendu en cascade)
    const run = async () => { await loadProfile() }
    run()
  }, [])

  async function handleManageSubscription() {
    setPortalLoading(true)
    setPortalError(null)
    try {
      const res = await fetch('/api/stripe/portal', { method: 'POST' })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
        return
      }
      setPortalError("Impossible d'ouvrir la gestion de l'abonnement. Contactez le support.")
    } catch (error) {
      console.error('Portal error:', error)
      setPortalError("Impossible d'ouvrir la gestion de l'abonnement. Contactez le support.")
    }
    setPortalLoading(false)
  }

  async function handleSubscribe() {
    setCheckoutLoading(true)
    setCheckoutError(null)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
      })

      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
        return
      }
      setCheckoutError(
        data.error === 'Already subscribed'
          ? 'Votre abonnement Pro est déjà actif. Rechargez la page.'
          : 'Le paiement est momentanément indisponible. Réessayez dans quelques minutes ou contactez le support.'
      )
    } catch (error) {
      console.error('Checkout error:', error)
      setCheckoutError('Le paiement est momentanément indisponible. Vérifiez votre connexion et réessayez.')
    }
    setCheckoutLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl">Chargement...</div>
      </div>
    )
  }

  // Check if user has active subscription
  const hasActiveSubscription = profile?.is_pro === true

  // Phase de test : pas d'abonnement à proposer (les abonnés existants gardent la gestion ci-dessous)
  if (FREE_ACCESS && !hasActiveSubscription) {
    return (
      <div className="page">
        <section className="block" style={{ paddingTop: '72px', paddingBottom: '96px' }}>
          <div className="wrap" style={{ maxWidth: '560px', textAlign: 'center' }}>
            <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '16px' }}>
              Phase de test
            </div>
            <h1 style={{ fontSize: '36px', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.2, marginBottom: '16px' }}>
              Tout est gratuit pour l&apos;instant
            </h1>
            <p style={{ color: 'var(--fg-2)', fontSize: '16px', lineHeight: 1.6, marginBottom: '32px' }}>
              Aucun abonnement n&apos;est nécessaire : vous avez accès à toutes les questions, aux mocks chronométrés,
              aux trois examens blancs de 180 questions et aux fiches de cours. Si une offre payante est lancée, vous en serez prévenu à l&apos;avance.
            </p>
            <Link href="/practice" className="btn" style={{ background: 'var(--acc)', color: 'var(--bg-0)', fontWeight: 500 }}>
              S&apos;entraîner
            </Link>
            <p style={{ marginTop: '32px', fontSize: '13px', color: 'var(--fg-3)' }}>
              Une question ?{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--acc)', textDecoration: 'underline' }}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="page">
      {/* Radial glow background */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(800px, 100%)',
          height: '600px',
          background: 'radial-gradient(circle at 50% 0%, oklch(0.78 0.16 180 / 0.15), transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <section className="block" style={{ paddingTop: '72px', paddingBottom: '96px', position: 'relative', zIndex: 1 }}>
        <div className="wrap" style={{ maxWidth: '640px', textAlign: 'center' }}>
          {/* Eyebrow */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              fontWeight: 500,
              color: 'var(--acc)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              marginBottom: '24px',
              padding: '6px 14px',
              border: '1px solid oklch(0.78 0.16 180 / 0.3)',
              borderRadius: '99px',
              background: 'oklch(0.78 0.16 180 / 0.08)'
            }}
          >
            〔 TARIF UNIQUE — RIEN À NÉGOCIER 〕
          </div>

          {/* Title */}
          <h1
            style={{
              fontSize: '40px',
              fontWeight: 400,
              letterSpacing: '-0.025em',
              margin: '0 0 56px',
              lineHeight: 1.2,
              color: 'var(--fg-0)'
            }}
          >
            Le prix d&apos;un café par semaine.
          </h1>

          {/* Pricing Card */}
          {!hasActiveSubscription ? (
            <div
              style={{
                background: 'var(--bg-1)',
                border: '1px solid var(--line-strong)',
                borderRadius: 'var(--radius)',
                padding: '36px',
                maxWidth: '480px',
                margin: '0 auto',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="pricing-card-corners"
            >
              {/* Accent corners */}
              <style jsx>{`
                .pricing-card-corners::before,
                .pricing-card-corners::after {
                  content: '';
                  position: absolute;
                  width: 20px;
                  height: 20px;
                  border: 2px solid var(--acc);
                }
                .pricing-card-corners::before {
                  top: 0;
                  left: 0;
                  border-right: none;
                  border-bottom: none;
                }
                .pricing-card-corners::after {
                  top: 0;
                  right: 0;
                  border-left: none;
                  border-bottom: none;
                }
                .pricing-card-corners-bottom::before,
                .pricing-card-corners-bottom::after {
                  content: '';
                  position: absolute;
                  width: 20px;
                  height: 20px;
                  border: 2px solid var(--acc);
                }
                .pricing-card-corners-bottom::before {
                  bottom: -36px;
                  left: -36px;
                  border-right: none;
                  border-top: none;
                }
                .pricing-card-corners-bottom::after {
                  bottom: -36px;
                  right: -36px;
                  border-left: none;
                  border-top: none;
                }
              `}</style>

              {/* Bottom corners via pseudo elements on inner div */}
              <div
                style={{ position: 'relative', zIndex: 1 }}
                className="pricing-card-corners-bottom"
              >

                {/* Label */}
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    fontWeight: 500,
                    color: 'var(--acc)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '20px'
                  }}
                >
                  CharterPath · Standard
                </div>

                {/* Price */}
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'clamp(44px, 13vw, 56px)',
                    fontWeight: 500,
                    letterSpacing: '-0.04em',
                    color: 'var(--fg-0)',
                    lineHeight: 1,
                    marginBottom: '12px'
                  }}
                >
                  €7,99 <span style={{ fontSize: '20px', color: 'var(--fg-2)' }}>/ mois</span>
                </div>

                {/* Comparison */}
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    color: 'var(--fg-3)',
                    marginBottom: '32px',
                    paddingBottom: '24px',
                    borderBottom: '1px solid var(--line-soft)'
                  }}
                >
                  Schweser Premium · 1 290€ — <span style={{ color: 'var(--acc)' }}>99,4% d&apos;économie</span>
                </div>

                {/* Features */}
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 32px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    textAlign: 'left'
                  }}
                >
                  {[
                    'Des centaines de questions au format CFA Level 1',
                    'Algorithme de répétition espacée (SM-2)',
                    'Examens blancs chronométrés illimités',
                    'Statistiques détaillées par matière',
                    'Accès mobile iOS / Android / Web'
                  ].map((feature, index) => (
                    <li
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        fontSize: '14px',
                        color: 'var(--fg-1)',
                        lineHeight: 1.5
                      }}
                    >
                      <div
                        style={{
                          width: '14px',
                          height: '14px',
                          flexShrink: 0,
                          marginTop: '2px',
                          background: 'oklch(0.78 0.16 180 / 0.12)',
                          border: '1px solid var(--acc)',
                          borderRadius: '2px',
                          display: 'grid',
                          placeItems: 'center',
                          fontSize: '10px',
                          color: 'var(--acc)',
                          fontWeight: 700
                        }}
                      >
                        ✓
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={handleSubscribe}
                  disabled={checkoutLoading}
                  className="btn btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '14px 24px',
                    fontSize: '15px',
                    marginBottom: '20px',
                    opacity: checkoutLoading ? 0.6 : 1,
                    cursor: checkoutLoading ? 'wait' : 'pointer'
                  }}
                >
                  {checkoutLoading ? 'Redirection vers Stripe...' : 'Passer Pro — 7,99€/mois'}
                </button>
                {checkoutError && (
                  <div role="alert" style={{ marginTop: '-8px', marginBottom: '20px', fontSize: '13px', color: 'var(--danger)' }}>
                    {checkoutError}
                  </div>
                )}

                {/* Footer */}
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: 'var(--fg-3)',
                    textAlign: 'center',
                    lineHeight: 1.5
                  }}
                >
                  Stripe · CB / Apple Pay / SEPA · facture mensuelle
                </div>
              </div>
            </div>
          ) : (
            // Active subscription state
            <div
              style={{
                background: 'var(--bg-1)',
                border: '1px solid var(--line-strong)',
                borderRadius: 'var(--radius)',
                padding: '36px',
                maxWidth: '480px',
                margin: '0 auto',
                textAlign: 'center'
              }}
            >
              {/* Active badge */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: 'var(--acc)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '20px',
                  padding: '6px 12px',
                  background: 'oklch(0.78 0.16 180 / 0.12)',
                  border: '1px solid var(--acc)',
                  borderRadius: '6px'
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    background: 'var(--acc)',
                    borderRadius: '50%',
                    boxShadow: '0 0 8px var(--acc)'
                  }}
                />
                Abonnement actif
              </div>

              <div
                style={{
                  fontSize: '18px',
                  fontWeight: 500,
                  color: 'var(--fg-0)',
                  marginBottom: '8px'
                }}
              >
                CharterPath Standard
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  color: 'var(--fg-2)',
                  marginBottom: '32px'
                }}
              >
                {subInfo?.renewsAt
                  ? `${subInfo.cancelAtPeriodEnd ? 'Se termine le' : 'Renouvellement le'} ${new Date(subInfo.renewsAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}${subInfo.amount != null && !subInfo.cancelAtPeriodEnd ? ` · ${(subInfo.amount / 100).toLocaleString('fr-FR', { style: 'currency', currency: (subInfo.currency || 'eur').toUpperCase() })}` : ''}`
                  : 'Abonnement Pro actif'}
              </div>

              <button
                onClick={handleManageSubscription}
                disabled={portalLoading}
                className="btn btn-ghost"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  padding: '12px 20px',
                  cursor: portalLoading ? 'wait' : 'pointer',
                  opacity: portalLoading ? 0.6 : 1
                }}
              >
                {portalLoading ? 'Redirection vers Stripe…' : "Gérer l'abonnement"}
              </button>
              {portalError && (
                <div style={{ marginTop: '12px', fontSize: '13px', color: 'var(--danger)' }}>{portalError}</div>
              )}
            </div>
          )}

          {/* FAQ or additional info */}
          <div
            style={{
              marginTop: '48px',
              fontSize: '13px',
              color: 'var(--fg-3)',
              lineHeight: 1.6
            }}
          >
            Annulation possible à tout moment · Remboursement intégral sous 14 jours ·
            Questions ? <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--acc)', textDecoration: 'underline', display: 'inline-block', padding: '12px 0' }}>{CONTACT_EMAIL}</a>
          </div>
        </div>
      </section>
    </div>
  )
}
