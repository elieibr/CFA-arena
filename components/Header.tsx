'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createBrowserClient } from '@supabase/ssr'
import type { User } from '@supabase/supabase-js'
import { ensureProfile } from '@/lib/ensure-profile'
import { FREE_ACCESS } from '@/lib/access'

type NavItem = { href: string; label: string; match?: (p: string) => boolean }

// Pratique libre, mocks et examen blanc sont regroupés sous « S'entraîner »
const isPractice = (p: string) => ['/practice', '/quiz', '/exam'].some((r) => p === r || p.startsWith(`${r}/`))

// Pages accessibles sans compte
const PUBLIC_NAV: NavItem[] = [
  { href: '/', label: 'Accueil', match: (p) => p === '/' },
  { href: '/courses', label: 'Cours', match: (p) => p.startsWith('/courses') },
  { href: '/practice', label: "S'entraîner", match: isPractice },
  { href: '/blog', label: 'Blog', match: (p) => p.startsWith('/blog') },
]

// Pages réservées aux utilisateurs connectés (protégées par proxy.ts)
const PRIVATE_NAV: NavItem[] = [
  { href: '/dashboard', label: 'Accueil', match: (p) => p === '/dashboard' },
  { href: '/practice', label: "S'entraîner", match: isPractice },
  { href: '/courses', label: 'Cours', match: (p) => p.startsWith('/courses') },
  { href: '/review', label: 'Révision', match: (p) => p.startsWith('/review') },
  { href: '/statistics', label: 'Stats', match: (p) => p === '/statistics' },
  { href: '/leaderboard', label: 'Classement', match: (p) => p === '/leaderboard' },
  { href: '/blog', label: 'Blog', match: (p) => p.startsWith('/blog') },
]

const menuItemStyle: React.CSSProperties = {
  display: 'block',
  width: '100%',
  padding: '12px 16px',
  color: 'var(--fg-1)',
  fontSize: '14px',
  textAlign: 'left',
  textDecoration: 'none',
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
}

export default function Header() {
  const pathname = usePathname() ?? '/'
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [username, setUsername] = useState<string | null>(null)
  const [authLoaded, setAuthLoaded] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement>(null)

  const supabase = useMemo(
    () => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!),
    []
  )

  // Suit la session : le header se met à jour à la connexion et à la déconnexion sans recharger la page.
  useEffect(() => {
    let cancelled = false

    async function applyUser(u: User | null) {
      if (cancelled) return
      setUser(u)
      setAuthLoaded(true)
      if (!u) {
        setUsername(null)
        return
      }
      // Crée le profil s'il manque (compte sans ligne dans `profiles`)
      const profile = await ensureProfile(supabase, u)
      if (!cancelled) setUsername((profile as { username?: string } | null)?.username ?? null)
    }

    supabase.auth.getUser().then(({ data }) => applyUser(data.user))
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      applyUser(session?.user ?? null)
    })
    return () => {
      cancelled = true
      sub.subscription.unsubscribe()
    }
  }, [supabase])

  useEffect(() => {
    if (!profileMenuOpen) return
    function handleClickOutside(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false)
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setProfileMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [profileMenuOpen])

  async function handleLogout() {
    setProfileMenuOpen(false)
    setMobileMenuOpen(false)
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const navItems = user ? PRIVATE_NAV : PUBLIC_NAV
  const initials = (username ?? user?.email ?? 'CP').substring(0, 2).toUpperCase()

  return (
    <header className="site">
      <div className="wrap">
        <div className="nav">
          <Link href={user ? '/dashboard' : '/'} className="brand" aria-label="CharterPath, accueil">
            {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG statique */}
            <img src="/charterpath-logo.svg" width="170" height="42" alt="CharterPath" />
          </Link>

          <nav className="primary desktop-only" aria-label="Navigation principale">
            {authLoaded &&
              navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={item.match?.(pathname) ? 'active' : ''}
                  aria-current={item.match?.(pathname) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className="nav-end">
            {authLoaded && !user && (
              <div className="header-auth-cta">
                <Link href="/login" className="btn btn-ghost btn-sm" style={{ minHeight: '36px' }}>
                  Se connecter
                </Link>
                <Link
                  href="/signup"
                  className="btn btn-sm"
                  style={{ minHeight: '36px', background: 'var(--acc)', color: 'var(--bg-0)' }}
                >
                  Commencer gratuitement
                </Link>
              </div>
            )}

            {user && (
              <div style={{ position: 'relative' }} ref={profileMenuRef}>
                <button
                  type="button"
                  className="avatar"
                  title={username || 'Profil'}
                  aria-label="Menu du compte"
                  aria-haspopup="menu"
                  aria-expanded={profileMenuOpen}
                  onClick={() => setProfileMenuOpen((o) => !o)}
                >
                  {initials}
                </button>

                {profileMenuOpen && (
                  <div
                    role="menu"
                    className="header-dropdown"
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 8px)',
                      right: 0,
                      background: 'var(--bg-1)',
                      border: '1px solid var(--line)',
                      borderRadius: '8px',
                      minWidth: '200px',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                      zIndex: 100,
                      overflow: 'hidden',
                    }}
                  >
                    <Link role="menuitem" href={username ? `/profile/${username}` : '/settings'} onClick={() => setProfileMenuOpen(false)} style={menuItemStyle}>
                      Mon profil
                    </Link>
                    {!FREE_ACCESS && (
                      <Link role="menuitem" href="/subscription" style={menuItemStyle} onClick={() => setProfileMenuOpen(false)}>
                        Abonnement
                      </Link>
                    )}
                    <Link role="menuitem" href="/settings" style={menuItemStyle} onClick={() => setProfileMenuOpen(false)}>
                      Paramètres
                    </Link>
                    <button role="menuitem" type="button" onClick={handleLogout} style={{ ...menuItemStyle, borderTop: '1px solid var(--line)' }}>
                      Se déconnecter
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {mobileMenuOpen && (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Navigation mobile">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={item.match?.(pathname) ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <div style={{ borderTop: '1px solid var(--line)', margin: '8px 0' }}></div>
            {user ? (
              <>
                {!FREE_ACCESS && (
                  <Link href="/subscription" onClick={() => setMobileMenuOpen(false)}>
                    Abonnement
                  </Link>
                )}
                <Link href="/settings" onClick={() => setMobileMenuOpen(false)}>Paramètres</Link>
                <button type="button" onClick={handleLogout} style={{ ...menuItemStyle, fontSize: '15px' }}>
                  Se déconnecter
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>Se connecter</Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ background: 'var(--acc)', color: 'var(--bg-0)', textAlign: 'center', fontWeight: 500 }}
                >
                  Commencer gratuitement
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
