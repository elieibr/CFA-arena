'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FREE_ACCESS } from '@/lib/access'
import { useRouter } from 'next/navigation'

export default function LandingPage() {
  const router = useRouter()
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div style={{ background: 'var(--bg-0)', minHeight: '100vh' }}>
      {/* Hero */}
      <section style={{ padding: '120px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-block',
            padding: '6px 12px',
            background: 'var(--bg-1)',
            border: '1px solid var(--line)',
            borderRadius: '6px',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--acc)',
            marginBottom: '32px',
            fontWeight: 500
          }}>
            [ CFA LEVEL 1 · TERMINAL ]
          </div>

          <h1 className="landing-hero-title" style={{
            fontSize: '72px',
            fontWeight: 700,
            color: 'var(--fg-0)',
            lineHeight: 1.1,
            marginBottom: '24px',
            letterSpacing: '-2px'
          }}>
            Préparez le CFA Level&nbsp;1.<br />Sérieusement.
          </h1>

          <p style={{
            fontSize: '20px',
            color: 'var(--fg-2)',
            lineHeight: 1.6,
            marginBottom: '48px',
            maxWidth: '700px',
            margin: '0 auto 48px'
          }}>
            Plus de 650 questions au format CFA, 40 mocks chronométrés, les formules à connaître et des statistiques précises sur vos points faibles. Une préparation sérieuse, sans distraction.
          </p>

          <div className="landing-hero-buttons" style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '64px' }}>
            <Link href="/signup" style={{
              padding: '14px 32px',
              fontSize: '16px',
              background: '#00e0c6',
              color: '#07090c',
              fontWeight: 600,
              borderRadius: '8px',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'all 0.15s ease'
            }}>
              Commencer gratuitement
            </Link>
            <Link href="/login" className="btn btn-ghost" style={{ padding: '14px 32px', fontSize: '16px', justifyContent: 'center' }}>
              Se connecter
            </Link>
          </div>

          {/* Stats */}
          <div className="landing-stats-strip" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            padding: '24px',
            background: 'var(--bg-1)',
            border: '1px solid var(--line)',
            borderRadius: '12px'
          }}>
            {[
              '650+ QUESTIONS',
              '40 MOCKS CHRONOMÉTRÉS',
              '10 MATIÈRES',
              'GRATUIT POUR COMMENCER'
            ].map((stat, i) => (
              <div key={i} style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--fg-2)',
                fontWeight: 600
              }}>
                {stat}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: '80px 24px', background: 'var(--bg-1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '42px',
            fontWeight: 600,
            color: 'var(--fg-0)',
            textAlign: 'center',
            marginBottom: '64px',
            letterSpacing: '-1px'
          }}>
            Tout ce dont vous avez besoin
          </h2>

          <div className="landing-features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
            {[
              {
                title: 'Questions au format examen',
                desc: "Plus de 650 questions à trois choix, rédigées dans le style de l'examen, avec une explication détaillée pour chaque réponse.",
                icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00e0c6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="2" width="18" height="20" rx="2"/><path d="M7 6h10M7 10h10M7 14h6"/></svg>
              },
              {
                title: 'Mocks chronométrés',
                desc: "4 mocks par matière, 90 secondes par question, avec graphiques et tableaux. Correction détaillée et bilan par reading.",
                icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00e0c6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>
              },
              {
                title: 'Formules et fiches',
                desc: 'Les formules à connaître et des fiches de cours par matière, pour réviser vite avant de vous tester.',
                icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00e0c6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16v16H4z"/><path d="M8 9h3M9.5 7.5v3M13 9h3M8 15.5l3-3M8 12.5l3 3M13 14h3M13 16h3"/></svg>
              },
              {
                title: 'Statistiques précises',
                desc: 'Taux de réussite par matière, temps moyen, scores des mocks et percentile par matière calculé de façon anonyme. Vos erreurs alimentent la révision espacée.',
                icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00e0c6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M18 17l-4-4-4 4-4-8"/></svg>
              }
            ].map((feature, i) => (
              <div key={i} style={{
                padding: '32px',
                background: '#0c1015',
                border: '1px solid #1c232d',
                borderRadius: '12px'
              }}>
                <div style={{ marginBottom: '16px' }}>{feature.icon}</div>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: 'var(--fg-0)',
                  marginBottom: '12px'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  fontSize: '15px',
                  color: 'var(--fg-2)',
                  lineHeight: 1.6
                }}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      {FREE_ACCESS ? (
        <section id="pricing" style={{ padding: '80px 24px' }}>
          <div
            style={{
              maxWidth: '760px',
              margin: '0 auto',
              padding: '48px 40px',
              background: '#0c1015',
              border: '1px solid #1c232d',
              borderRadius: '12px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--acc)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '12px',
              }}
            >
              Phase de test
            </div>
            <h2 style={{ fontSize: '36px', fontWeight: 600, color: 'var(--fg-0)', letterSpacing: '-1px', marginBottom: '16px' }}>
              Tout est gratuit
            </h2>
            <p style={{ fontSize: '16px', color: 'var(--fg-2)', lineHeight: 1.6, marginBottom: '32px' }}>
              Accès complet aux 10 matières : pratique libre, mocks chronométrés avec graphiques et tableaux, examen blanc,
              fiches de cours et formules. Sans carte bancaire. Vos retours nous aident à améliorer la plateforme.
            </p>
            <Link href="/signup" className="btn" style={{ justifyContent: 'center', background: 'var(--acc)', color: '#07090c', fontWeight: 500 }}>
              Commencer gratuitement
            </Link>
          </div>
        </section>
      ) : (
        <section id="pricing" style={{ padding: '80px 24px' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{
              fontSize: '42px',
              fontWeight: 600,
              color: 'var(--fg-0)',
              textAlign: 'center',
              marginBottom: '64px',
              letterSpacing: '-1px'
            }}>
              Tarifs transparents
            </h2>

            <div className="landing-pricing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
              {/* Free */}
              <div style={{
                padding: '40px',
                background: '#0c1015',
                border: '1px solid #1c232d',
                borderRadius: '12px'
              }}>
                <div style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--fg-2)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '12px'
                }}>
                  FREE
                </div>
                <div style={{
                  fontSize: '48px',
                  fontWeight: 700,
                  color: 'var(--fg-0)',
                  marginBottom: '8px'
                }}>
                  0€
                </div>
                <div style={{
                  fontSize: '14px',
                  color: 'var(--fg-3)',
                  marginBottom: '32px',
                  fontFamily: 'var(--font-mono)'
                }}>
                  Gratuit pour toujours
                </div>

                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}>
                  {[
                    '100 questions offertes',
                    'Toutes les matières',
                    'Statistiques par matière'
                  ].map((item, i) => (
                    <li key={i} style={{
                      fontSize: '15px',
                      color: 'var(--fg-1)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}>
                      <span style={{ color: 'var(--acc)' }}>✓</span> {item}
                    </li>
                  ))}
                </ul>

                <Link href="/signup" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
                  Commencer gratuitement
                </Link>
              </div>

              {/* Pro */}
              <div style={{
                padding: '40px',
                background: '#0c1015',
                border: '1px solid #1c232d',
                borderRadius: '12px',
                position: 'relative'
              }}>
                <div style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--acc)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '12px'
                }}>
                  PRO
                </div>
                <div style={{
                  fontSize: '48px',
                  fontWeight: 700,
                  color: 'var(--fg-0)',
                  marginBottom: '8px'
                }}>
                  7,99€<span style={{ fontSize: '20px', color: 'var(--fg-3)' }}>/mois</span>
                </div>
                <div style={{
                  fontSize: '14px',
                  color: 'var(--fg-3)',
                  marginBottom: '32px',
                  fontFamily: 'var(--font-mono)'
                }}>
                  Sans engagement
                </div>

                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}>
                  {[
                    'Questions illimitées',
                    '10 matières complètes',
                    'Fiches de cours + formules',
                    'Mocks chronométrés',
                    'Historique complet'
                  ].map((item, i) => (
                    <li key={i} style={{
                      fontSize: '15px',
                      color: 'var(--fg-1)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}>
                      <span style={{ color: 'var(--acc)' }}>✓</span> {item}
                    </li>
                  ))}
                </ul>

                <Link href="/subscription" className="btn" style={{ width: '100%', justifyContent: 'center', background: 'var(--acc)', color: '#07090c', fontWeight: 500 }}>
                  Passer Pro
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section style={{ padding: '80px 24px', background: 'var(--bg-1)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '42px',
            fontWeight: 600,
            color: 'var(--fg-0)',
            textAlign: 'center',
            marginBottom: '64px',
            letterSpacing: '-1px'
          }}>
            Questions fréquentes
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              {
                q: "C'est quoi le CFA Level 1 ?",
                a: "Le CFA Level 1 est le premier des trois niveaux de l'examen CFA, couvrant 10 matières de finance (éthique, quantitative methods, economics, FRA, corporate finance, equity, fixed income, derivatives, alternative investments, portfolio management)."
              },
              {
                q: "CharterPath remplace-t-il Schweser ?",
                a: "CharterPath est un complément idéal à Schweser ou Kaplan. Nos questions et nos mocks chronométrés vous permettent de vérifier vos connaissances matière par matière, et vos statistiques montrent précisément où retravailler."
              },
              {
                q: "Les questions sont-elles officielles ?",
                a: "Non, ce ne sont pas des questions du CFA Institute. Elles sont rédigées dans le style de l'examen (vignettes narratives, chiffres précis, 3 choix de réponse) et suivent la pondération officielle de chaque matière."
              },
              {
                q: 'Mes résultats sont-ils visibles par les autres ?',
                a: "Non. Vos résultats restent privés et aucun profil n'est public. Le percentile par matière vous situe de façon anonyme, à partir de 30 questions répondues et seulement si au moins 30 autres utilisateurs ont atteint ce seuil."
              },
              {
                ...(FREE_ACCESS
                  ? {
                      q: 'Est-ce vraiment gratuit ?',
                      a: "Oui. Pendant la phase de test, tout CharterPath est accessible gratuitement et sans carte bancaire. Si une offre payante est lancée plus tard, vous en serez prévenu à l'avance.",
                    }
                  : {
                      q: 'Puis-je annuler mon abonnement ?',
                      a: "Oui, l'abonnement Pro est sans engagement et résiliable à tout moment. Le plan Free reste gratuit pour toujours, dans la limite de 100 questions.",
                    }),
              }
            ].map((faq, i) => (
              <div key={i} style={{
                padding: '24px',
                background: 'var(--bg-1)',
                border: '1px solid var(--line)',
                borderRadius: '12px',
                cursor: 'pointer'
              }}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--fg-0)'
                  }}>
                    {faq.q}
                  </h3>
                  <span style={{
                    fontSize: '24px',
                    color: 'var(--fg-3)',
                    transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s'
                  }}>
                    ▼
                  </span>
                </div>
                {openFaq === i && (
                  <p style={{
                    fontSize: '15px',
                    color: 'var(--fg-2)',
                    lineHeight: 1.6,
                    marginTop: '16px',
                    paddingTop: '16px',
                    borderTop: '1px solid var(--line)'
                  }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 700,
            color: 'var(--fg-0)',
            marginBottom: '24px',
            letterSpacing: '-1px'
          }}>
            Prêt à passer le CFA ?
          </h2>
          <p style={{
            fontSize: '18px',
            color: 'var(--fg-2)',
            marginBottom: '40px',
            lineHeight: 1.6
          }}>
            {FREE_ACCESS
              ? 'Accès complet et gratuit pendant la phase de test, sans carte bancaire.'
              : '100 questions offertes, sans carte bancaire. Passez Pro quand vous voulez.'}
          </p>
          <Link href="/signup" style={{
            padding: '16px 48px',
            fontSize: '18px',
            background: '#00e0c6',
            color: '#07090c',
            fontWeight: 600,
            borderRadius: '8px',
            textDecoration: 'none',
            display: 'inline-block',
            transition: 'all 0.15s ease'
          }}>
            Créer mon compte gratuit
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--line)',
        padding: '48px 24px',
        background: 'var(--bg-0)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '24px',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <img src="/charterpath-logo.svg" width="170" height="42" alt="CharterPath" style={{ marginBottom: '12px' }} />
            <p style={{
              fontSize: '13px',
              color: 'var(--fg-3)',
              fontFamily: 'var(--font-mono)'
            }}>
              La plateforme de préparation CFA la plus sérieuse
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: '24px', rowGap: '0' }}>
            <Link href="/blog" style={{ fontSize: '14px', color: 'var(--fg-2)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: '44px' }}>Blog</Link>
            <Link href="/login" style={{ fontSize: '14px', color: 'var(--fg-2)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: '44px' }}>Se connecter</Link>
            <Link href="/signup" style={{ fontSize: '14px', color: 'var(--fg-2)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: '44px' }}>S&apos;inscrire</Link>
            <Link href="/terms" style={{ fontSize: '14px', color: 'var(--fg-2)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: '44px' }}>CGU</Link>
            <Link href="/privacy" style={{ fontSize: '14px', color: 'var(--fg-2)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: '44px' }}>Confidentialité</Link>
            <Link href="/legal" style={{ fontSize: '14px', color: 'var(--fg-2)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: '44px' }}>Mentions légales</Link>
          </div>
        </div>

        <div style={{
          maxWidth: '1200px',
          margin: '32px auto 0',
          paddingTop: '32px',
          borderTop: '1px solid var(--line)',
          textAlign: 'center',
          fontSize: '13px',
          color: 'var(--fg-3)',
          fontFamily: 'var(--font-mono)'
        }}>
          © 2026 CharterPath — Produit indépendant : le CFA Institute ne l&apos;approuve pas et ne garantit pas l&apos;exactitude de son contenu.
        </div>
      </footer>
    </div>
  )
}
