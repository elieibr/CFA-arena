import Link from 'next/link'

export const metadata = { title: 'Page introuvable — CharterPath' }

export default function NotFound() {
  return (
    <main style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', padding: '96px 24px', background: 'var(--bg-0)' }}>
      <div style={{ textAlign: 'center', maxWidth: '440px' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--acc)', letterSpacing: '0.1em', margin: '0 0 16px' }}>
          ERREUR 404
        </p>
        <h1 style={{ fontSize: 'clamp(28px, 7vw, 40px)', fontWeight: 600, margin: '0 0 12px' }}>Page introuvable</h1>
        <p style={{ color: 'var(--fg-2)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 32px' }}>
          Cette page n&apos;existe pas ou a été déplacée. Le profil que vous cherchez est peut-être privé.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn" style={{ background: 'var(--acc)', color: 'var(--bg-0)' }}>
            Retour à l&apos;accueil
          </Link>
          <Link href="/courses" className="btn btn-ghost">
            Voir les cours
          </Link>
        </div>
      </div>
    </main>
  )
}
