'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const origin = window.location.origin
    const { error } = await createClient().auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${origin}/auth/callback?next=/reset-password`,
    })
    setLoading(false)
    // Même message que l'adresse existe ou non : on ne révèle pas quels emails ont un compte.
    if (error && error.status !== 400) {
      setError("L'envoi a échoué. Veuillez réessayer dans quelques minutes.")
      return
    }
    setSent(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl">
        <div className="text-center">
          <h1 className="text-[28px] font-[600] mb-2">Mot de passe oublié</h1>
          <p className="text-gray-600 text-[14px]">
            Indiquez votre email : nous vous enverrons un lien pour choisir un nouveau mot de passe.
          </p>
        </div>

        {sent ? (
          <div role="status" className="border px-4 py-3 rounded-lg text-[14px] leading-[1.6]" style={{ borderColor: 'var(--line)', color: 'var(--fg-1)' }}>
            Si un compte existe pour <strong>{email}</strong>, un email vient de vous être envoyé. Pensez à vérifier vos spams.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div role="alert" className="border px-4 py-3 rounded-lg text-[14px]" style={{ background: 'rgba(229, 72, 77, 0.08)', borderColor: 'rgba(229, 72, 77, 0.35)', color: '#ff8f92' }}>
                {error}
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--acc)] focus:border-transparent"
                placeholder="votre@email.com"
              />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Envoi…' : 'Envoyer le lien'}
            </button>
          </form>
        )}

        <p className="text-center text-sm text-gray-600">
          <Link href="/login" style={{ color: 'var(--acc)' }}>Retour à la connexion</Link>
        </p>
      </div>
    </div>
  )
}
