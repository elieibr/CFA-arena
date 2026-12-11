import katex from 'katex'
import 'katex/dist/katex.min.css'
import { Fragment } from 'react'

function tex(src: string, display: boolean): string {
  return katex.renderToString(src, { displayMode: display, throwOnError: false, strict: 'ignore' })
}

// Découpe un paragraphe en texte brut, **gras**, $inline$ et $$bloc$$.
// Un dollar littéral (montant) s'écrit `\$` : il n'ouvre pas de formule.
const TOKEN = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+\*\*)/g
const DOLLAR = '\u0000'

function renderInline(raw: string) {
  const text = raw.replace(/\\\$/g, DOLLAR)
  const asTex = (s: string) => s.replaceAll(DOLLAR, '\\$')
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null
    if (part.startsWith('$$')) {
      return (
        <span
          key={i}
          className="block my-3 overflow-x-auto overflow-y-hidden"
          dangerouslySetInnerHTML={{ __html: tex(asTex(part.slice(2, -2)), true) }}
        />
      )
    }
    if (part.startsWith('$')) {
      const src = asTex(part.slice(1, -1))
      // Une longue formule en ligne ne peut pas passer à la ligne : on la rend défilable plutôt
      // que de laisser déborder la page sur mobile.
      const long = src.length > 40
      return (
        <span
          key={i}
          style={long ? { display: 'inline-block', maxWidth: '100%', overflowX: 'auto', overflowY: 'hidden', verticalAlign: 'bottom' } : undefined}
          dangerouslySetInnerHTML={{ __html: tex(src, false) }}
        />
      )
    }
    part = part.replaceAll(DOLLAR, '$')
    if (part.startsWith('**')) {
      return (
        <strong key={i} style={{ color: 'var(--fg-0)', fontWeight: 600 }}>
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

export default function RichText({ text, className }: { text: string; className?: string }) {
  const paragraphs = text.split(/\n{2,}/)
  return (
    <div className={className}>
      {paragraphs.map((p, i) => (
        <p key={i} style={{ margin: i === 0 ? 0 : '12px 0 0' }}>
          {renderInline(p)}
        </p>
      ))}
    </div>
  )
}
