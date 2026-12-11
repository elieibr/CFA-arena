'use client'

import { useState } from 'react'
import type { Calculator, CalcResult } from '@/data/calculators'

function format(r: CalcResult): string {
  if (!Number.isFinite(r.value)) return '—'
  switch (r.kind) {
    case 'money':
      return r.value.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    case 'percent':
      return `${r.value.toLocaleString('fr-FR', { maximumFractionDigits: 3 })} %`
    case 'years':
      return r.value.toLocaleString('fr-FR', { maximumFractionDigits: 3 })
    default:
      return r.value.toLocaleString('fr-FR', { maximumFractionDigits: 4 })
  }
}

function CalculatorCard({ calc }: { calc: Calculator }) {
  const [raw, setRaw] = useState<Record<string, string>>(
    () => Object.fromEntries(calc.inputs.map((i) => [i.key, String(i.default)]))
  )

  const values = Object.fromEntries(
    calc.inputs.map((i) => [i.key, raw[i.key].trim() === '' ? NaN : Number(raw[i.key].replace(',', '.'))])
  ) as Record<string, number>
  const valid = calc.inputs.every((i) => Number.isFinite(values[i.key]))
  const results = valid ? calc.compute(values) : []

  return (
    <article style={{ border: '1px solid var(--line)', borderRadius: '10px', background: 'var(--bg-1)', padding: '18px' }}>
      <h3 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--fg-0)', margin: '0 0 4px' }}>{calc.name}</h3>
      <p style={{ fontSize: '13px', color: 'var(--fg-3)', margin: '0 0 16px', lineHeight: 1.5 }}>{calc.description}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px', marginBottom: '16px' }}>
        {calc.inputs.map((i) => (
          <label key={i.key} style={{ display: 'grid', gap: '4px', fontSize: '12.5px', color: 'var(--fg-2)' }}>
            {i.label}
            <input
              type="text"
              inputMode="decimal"
              value={raw[i.key]}
              onChange={(e) => setRaw((prev) => ({ ...prev, [i.key]: e.target.value }))}
              aria-invalid={!Number.isFinite(values[i.key])}
              style={{
                minHeight: '40px',
                padding: '0 10px',
                borderRadius: '8px',
                border: `1px solid ${Number.isFinite(values[i.key]) ? 'var(--line)' : '#e5484d'}`,
                background: 'var(--bg-0)',
                color: 'var(--fg-0)',
                fontSize: '14px',
                fontFamily: 'var(--font-mono)',
              }}
            />
            {i.hint && <span style={{ fontSize: '11.5px', color: 'var(--fg-3)' }}>{i.hint}</span>}
          </label>
        ))}
      </div>

      {valid ? (
        <dl style={{ margin: 0, display: 'grid', gap: '8px', borderTop: '1px solid var(--line)', paddingTop: '14px' }}>
          {results.map((r) => (
            <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline' }}>
              <dt style={{ fontSize: '13.5px', color: 'var(--fg-2)' }}>{r.label}</dt>
              <dd style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '15px', color: 'var(--acc)', textAlign: 'right' }}>
                {format(r)}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p style={{ fontSize: '13px', color: '#e5484d', margin: 0 }}>Remplissez tous les champs avec des nombres valides.</p>
      )}
    </article>
  )
}

export default function CalculatorPanel({ calculators }: { calculators: Calculator[] }) {
  return (
    <div style={{ display: 'grid', gap: '16px' }}>
      {calculators.map((c) => (
        <CalculatorCard key={c.id} calc={c} />
      ))}
    </div>
  )
}
