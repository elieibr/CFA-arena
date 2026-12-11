'use client'

import { useEffect, useRef, useState } from 'react'
import type {
  ChartExhibit,
  DistributionExhibit,
  Exhibit as ExhibitData,
  TableExhibit,
  TreeExhibit,
  TreeNode,
} from '@/data/mocks/types'

const SERIES_COLORS = ['var(--acc)', '#e0a458', '#8fa3ff']
const AXIS = 'var(--fg-3)'
const GRID = 'var(--line)'
const LABEL = 'var(--fg-2)'

// Graduations « rondes » couvrant [min, max]
function niceTicks(min: number, max: number, count = 5): number[] {
  if (min === max) {
    min -= 1
    max += 1
  }
  const raw = (max - min) / count
  const mag = Math.pow(10, Math.floor(Math.log10(raw)))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag
  const start = Math.floor(min / step) * step
  const ticks: number[] = []
  for (let v = start; ticks.length === 0 || ticks[ticks.length - 1] < max - 1e-9; v += step)
    ticks.push(Math.round(v * 1e6) / 1e6)
  return ticks
}

function fmt(v: number): string {
  if (Math.abs(v) >= 1000) return v.toLocaleString('en-US')
  return String(Math.round(v * 100) / 100)
}

function Frame({ title, note, children }: { title?: string; note?: string; children: React.ReactNode }) {
  return (
    <figure
      style={{
        margin: '16px 0',
        background: 'var(--bg-0)',
        border: '1px solid var(--line)',
        borderRadius: '10px',
        padding: '14px 14px 12px',
      }}
    >
      {title && (
        <figcaption
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'var(--fg-2)',
            marginBottom: '10px',
          }}
        >
          {title}
        </figcaption>
      )}
      {children}
      {note && <p style={{ margin: '10px 0 0', fontSize: '12px', color: 'var(--fg-3)' }}>{note}</p>}
    </figure>
  )
}

function Table({ ex }: { ex: TableExhibit }) {
  const align = (i: number) => ex.align?.[i] ?? (i === 0 ? 'left' : 'right')
  return (
    <Frame title={ex.title} note={ex.note}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr>
              {ex.columns.map((c, i) => (
                <th
                  key={i}
                  scope="col"
                  style={{
                    textAlign: align(i),
                    padding: '8px 8px',
                    borderBottom: '1px solid var(--line-2, var(--line))',
                    color: 'var(--fg-2)',
                    fontWeight: 500,
                    verticalAlign: 'bottom',
                  }}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ex.rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, i) => (
                  <td
                    key={i}
                    style={{
                      textAlign: align(i),
                      padding: '8px 8px',
                      borderBottom: r === ex.rows.length - 1 ? 'none' : '1px solid var(--line)',
                      color: i === 0 ? 'var(--fg-1)' : 'var(--fg-0)',
                      fontFamily: i === 0 ? undefined : 'var(--font-mono)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  )
}

const MAX_W = 640
type Pad = { l: number; r: number; t: number; b: number }

// Largeur de dessin = largeur réelle du conteneur : le texte garde sa taille sur mobile
// au lieu d'être réduit avec tout le graphique.
function useFitWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(MAX_W)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      setW(Math.max(280, Math.min(MAX_W, Math.round(entry.contentRect.width))))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}

function Axes({
  xTicks,
  yTicks,
  sx,
  sy,
  xLabel,
  yLabel,
  xTickLabel,
  ySuffix = '',
  W,
  H,
  PAD,
  rotateX = false,
}: {
  W: number
  H: number
  PAD: Pad
  rotateX?: boolean
  xTicks: number[]
  yTicks: number[]
  sx: (v: number) => number
  sy: (v: number) => number
  xLabel: string
  yLabel: string
  xTickLabel?: (v: number) => string
  ySuffix?: string
}) {
  return (
    <g fontSize="11" fill={AXIS} fontFamily="var(--font-mono)">
      {yTicks.map((t) => (
        <g key={`y${t}`}>
          <line x1={PAD.l} x2={W - PAD.r} y1={sy(t)} y2={sy(t)} stroke={GRID} strokeWidth={t === 0 ? 1.2 : 0.6} />
          <text x={PAD.l - 8} y={sy(t) + 4} textAnchor="end">
            {fmt(t)}
            {ySuffix}
          </text>
        </g>
      ))}
      {xTicks.map((t) => (
        <text
          key={`x${t}`}
          x={sx(t)}
          y={H - PAD.b + 18}
          textAnchor={rotateX ? 'end' : 'middle'}
          transform={rotateX ? `rotate(-35 ${sx(t)} ${H - PAD.b + 14})` : undefined}
        >
          {xTickLabel ? xTickLabel(t) : fmt(t)}
        </text>
      ))}
      <text
        x={(PAD.l + W - PAD.r) / 2}
        y={H - 6}
        textAnchor="middle"
        fill={LABEL}
        fontFamily="var(--font-sans)"
        fontSize="12"
      >
        {xLabel}
      </text>
      <text
        transform={`translate(14 ${(PAD.t + H - PAD.b) / 2}) rotate(-90)`}
        textAnchor="middle"
        fill={LABEL}
        fontFamily="var(--font-sans)"
        fontSize="12"
      >
        {yLabel}
      </text>
    </g>
  )
}

function Chart({ ex }: { ex: ChartExhibit }) {
  const [boxRef, W] = useFitWidth()
  const narrow = W < 480
  const rotateX = narrow && ex.type === 'bar' && (ex.categories ?? []).some((c) => c.length > 4)
  const H = narrow ? 260 : 300
  const PAD: Pad = { l: narrow ? 46 : 58, r: 14, t: 14, b: rotateX ? 84 : 46 }
  const suffix = ex.valueSuffix ?? ''
  const all = ex.series.flatMap((s) => s.points)
  const ys = all.map((p) => p[1])
  let yMin = Math.min(...ys)
  let yMax = Math.max(...ys)
  if (ex.type === 'bar') {
    yMin = Math.min(0, yMin)
    yMax = Math.max(0, yMax)
  }
  let xMin: number
  let xMax: number
  if (ex.type === 'bar') {
    xMin = -0.5
    xMax = (ex.categories?.length ?? all.length) - 0.5
  } else {
    xMin = Math.min(...all.map((p) => p[0]))
    xMax = Math.max(...all.map((p) => p[0]))
  }
  if (ex.fit) {
    const f = (x: number) => ex.fit!.intercept + ex.fit!.slope * x
    yMin = Math.min(yMin, f(xMin), f(xMax))
    yMax = Math.max(yMax, f(xMin), f(xMax))
  }
  const yTicks = niceTicks(yMin, yMax, narrow ? 4 : 5)
  const y0 = yTicks[0]
  const y1 = yTicks[yTicks.length - 1]
  let xTicks: number[]
  if (ex.type === 'bar') xTicks = (ex.categories ?? []).map((_, i) => i)
  else if (ex.xIntegers) {
    const step = Math.max(1, Math.ceil((xMax - xMin) / (narrow ? 4 : 6)))
    xTicks = []
    for (let v = Math.floor(xMin); xTicks.length === 0 || xTicks[xTicks.length - 1] < xMax; v += step) xTicks.push(v)
  } else xTicks = niceTicks(xMin, xMax, narrow ? 4 : 6)
  const x0 = ex.type === 'bar' ? xMin : xTicks[0]
  const x1 = ex.type === 'bar' ? xMax : xTicks[xTicks.length - 1]

  const sx = (v: number) => PAD.l + ((v - x0) / (x1 - x0)) * (W - PAD.l - PAD.r)
  const sy = (v: number) => H - PAD.b - ((v - y0) / (y1 - y0)) * (H - PAD.t - PAD.b)
  const band = ex.type === 'bar' ? (W - PAD.l - PAD.r) / (ex.categories?.length ?? 1) : 0
  const nSeries = ex.series.length

  return (
    <Frame title={ex.title} note={ex.note}>
      <div ref={boxRef}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          role="img"
          aria-label={ex.title ?? 'Graphique'}
          style={{ display: 'block' }}
        >
          <Axes
            W={W}
            H={H}
            PAD={PAD}
            rotateX={rotateX}
            xTicks={xTicks}
            yTicks={yTicks}
            sx={sx}
            sy={sy}
            xLabel={ex.xLabel}
            yLabel={ex.yLabel}
            ySuffix={suffix}
            xTickLabel={ex.type === 'bar' ? (i) => ex.categories?.[i] ?? '' : ex.xIntegers ? (v) => String(v) : undefined}
          />

          {ex.type === 'bar' &&
            ex.series.map((s, si) =>
              s.points.map(([x, y]) => {
                const bw = (band * 0.7) / nSeries
                const bx = sx(x) - (band * 0.7) / 2 + si * bw
                const top = Math.min(sy(y), sy(0))
                const h = Math.abs(sy(y) - sy(0))
                return (
                  <g key={`${si}-${x}`}>
                    <rect
                      x={bx}
                      y={top}
                      width={bw - 2}
                      height={Math.max(h, 1)}
                      rx="2"
                      fill={SERIES_COLORS[si % 3]}
                      opacity="0.85"
                    />
                    {ex.showValues && (
                      <text
                        x={bx + (bw - 2) / 2}
                        y={y >= 0 ? top - 5 : top + h + 13}
                        textAnchor="middle"
                        fontSize="11"
                        fill="var(--fg-1)"
                        fontFamily="var(--font-mono)"
                      >
                        {fmt(y)}
                        {suffix}
                      </text>
                    )}
                  </g>
                )
              }),
            )}

          {ex.type === 'line' &&
            ex.series.map((s, si) => (
              <g key={si}>
                <polyline
                  points={s.points.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')}
                  fill="none"
                  stroke={SERIES_COLORS[si % 3]}
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {!ex.hideDots &&
                  s.points.map(([x, y]) => <circle key={x} cx={sx(x)} cy={sy(y)} r="3" fill={SERIES_COLORS[si % 3]} />)}
              </g>
            ))}

          {ex.type === 'scatter' &&
            ex.series.map((s, si) =>
              s.points.map(([x, y], i) => (
                <circle key={`${si}-${i}`} cx={sx(x)} cy={sy(y)} r="3.5" fill={SERIES_COLORS[si % 3]} opacity="0.75" />
              )),
            )}

          {ex.fit && (
            <g>
              <line
                x1={sx(xMin)}
                y1={sy(ex.fit.intercept + ex.fit.slope * xMin)}
                x2={sx(xMax)}
                y2={sy(ex.fit.intercept + ex.fit.slope * xMax)}
                stroke="#e0a458"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              {ex.fit.label && (
                <text
                  x={ex.fit.slope > 0 ? PAD.l + 8 : W - PAD.r - 4}
                  y={PAD.t + 14}
                  textAnchor={ex.fit.slope > 0 ? 'start' : 'end'}
                  fontSize="12"
                  fill="#e0a458"
                  fontFamily="var(--font-mono)"
                >
                  {ex.fit.label}
                </text>
              )}
            </g>
          )}
        </svg>
      </div>
      {nSeries > 1 && (
        <div
          style={{
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
            marginTop: '6px',
            fontSize: '12px',
            color: 'var(--fg-2)',
          }}
        >
          {ex.series.map((s, si) => (
            <span key={si} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: SERIES_COLORS[si % 3] }} />
              {s.name}
            </span>
          ))}
        </div>
      )}
    </Frame>
  )
}

function Distribution({ ex }: { ex: DistributionExhibit }) {
  const [boxRef, W] = useFitWidth()
  const lo = ex.mean - 4 * ex.sd
  const hi = ex.mean + 4 * ex.sd
  const pdf = (x: number) => Math.exp(-0.5 * ((x - ex.mean) / ex.sd) ** 2) / (ex.sd * Math.sqrt(2 * Math.PI))
  const peak = pdf(ex.mean)
  const H2 = 240
  const sx = (v: number) => 16 + ((v - lo) / (hi - lo)) * (W - 32)
  const sy = (v: number) => H2 - 40 - (v / peak) * (H2 - 40 - 24)
  const N = 160
  const curve = Array.from({ length: N + 1 }, (_, i) => lo + ((hi - lo) * i) / N)
  const area = (a: number, b: number) => {
    const from = Math.max(a, lo)
    const to = Math.min(b, hi)
    const xs = Array.from({ length: 61 }, (_, i) => from + ((to - from) * i) / 60)
    return `M${sx(from)},${sy(0)} ` + xs.map((x) => `L${sx(x)},${sy(pdf(x))}`).join(' ') + ` L${sx(to)},${sy(0)} Z`
  }
  const ticks = [-3, -2, -1, 0, 1, 2, 3].map((k) => ex.mean + k * ex.sd)

  return (
    <Frame title={ex.title} note={ex.note}>
      <div ref={boxRef}>
        <svg
          viewBox={`0 0 ${W} ${H2}`}
          width="100%"
          role="img"
          aria-label={ex.title ?? 'Distribution'}
          style={{ display: 'block' }}
        >
          {ex.shade.map((s, i) => (
            <path key={i} d={area(s.from, s.to)} fill="var(--acc)" opacity="0.5" />
          ))}
          <path
            d={curve.map((x, i) => `${i ? 'L' : 'M'}${sx(x)},${sy(pdf(x))}`).join(' ')}
            fill="none"
            stroke="var(--fg-0)"
            strokeWidth="1.8"
          />
          <line x1={sx(lo)} x2={sx(hi)} y1={sy(0)} y2={sy(0)} stroke={AXIS} />
          <g fontSize="11" fill={AXIS} fontFamily="var(--font-mono)">
            {ticks.map((t) => (
              <g key={t}>
                <line x1={sx(t)} x2={sx(t)} y1={sy(0)} y2={sy(0) + 4} stroke={AXIS} />
                <text x={sx(t)} y={sy(0) + 17} textAnchor="middle">
                  {fmt(t)}
                </text>
              </g>
            ))}
          </g>
          {ex.markers?.map((m, i) => (
            <g key={i}>
              <line
                x1={sx(m.x)}
                x2={sx(m.x)}
                y1={sy(0)}
                y2={22}
                stroke={m.dashed ? '#e0a458' : 'var(--acc)'}
                strokeWidth="1.5"
                strokeDasharray={m.dashed ? '5 4' : undefined}
              />
              <text
                x={sx(m.x) + (m.x < ex.mean === !!m.dashed ? 4 : -4)}
                y={14}
                textAnchor={m.x < ex.mean === !!m.dashed ? 'start' : 'end'}
                fontSize="11"
                fill={m.dashed ? '#e0a458' : 'var(--acc)'}
                fontFamily="var(--font-mono)"
              >
                {m.label}
              </text>
            </g>
          ))}
          {ex.xLabel && (
            <text x={W / 2} y={H2 - 4} textAnchor="middle" fontSize="12" fill={LABEL}>
              {ex.xLabel}
            </text>
          )}
        </svg>
      </div>
    </Frame>
  )
}

// Version mobile de l'arbre : liste indentée, lisible sans zoom
function TreeList({ node, depth = 0 }: { node: TreeNode; depth?: number }) {
  return (
    <div className={depth === 0 ? 'sm:hidden' : undefined}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '7px 10px',
          marginLeft: depth * 16,
          marginTop: depth === 0 ? 0 : 6,
          borderLeft: depth ? '2px solid var(--line)' : undefined,
          background: 'var(--bg-2)',
          borderRadius: '6px',
          fontSize: '13px',
        }}
      >
        <span style={{ color: 'var(--fg-0)' }}>{node.label}</span>
        {node.prob && (
          <span style={{ color: 'var(--acc)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{node.prob}</span>
        )}
      </div>
      {node.children?.map((c, i) => (
        <TreeList key={i} node={c} depth={depth + 1} />
      ))}
    </div>
  )
}

type Placed = { node: TreeNode; x: number; y: number; parent?: Placed }

function Tree({ ex }: { ex: TreeExhibit }) {
  const placed: Placed[] = []
  let leaf = 0
  let maxDepth = 0
  const ROW = 46
  function place(node: TreeNode, depth: number, parent?: Placed): number {
    maxDepth = Math.max(maxDepth, depth)
    const p: Placed = { node, x: depth, y: 0, parent }
    placed.push(p)
    if (!node.children?.length) {
      p.y = leaf++
    } else {
      const ys = node.children.map((c) => place(c, depth + 1, p))
      p.y = (ys[0] + ys[ys.length - 1]) / 2
    }
    return p.y
  }
  place(ex.root, 0)
  const H3 = Math.max(leaf, 1) * ROW + 16
  const colW = (MAX_W - 150) / Math.max(maxDepth, 1)
  const px = (d: number) => 70 + d * colW
  const py = (r: number) => 8 + ROW / 2 + r * ROW

  return (
    <Frame title={ex.title} note={ex.note}>
      <TreeList node={ex.root} />
      <div className="hidden sm:block">
        <svg
          viewBox={`0 0 ${MAX_W} ${H3}`}
          width="100%"
          style={{ display: 'block' }}
          role="img"
          aria-label={ex.title ?? 'Arbre de probabilités'}
        >
          {placed
            .filter((p) => p.parent)
            .map((p, i) => {
              const a = p.parent!
              const x1 = px(a.x) + 58
              const y1 = py(a.y)
              const x2 = px(p.x) - 62
              const y2 = py(p.y)
              return (
                <g key={i}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--line-2, var(--fg-3))" strokeWidth="1.2" />
                  {p.node.prob && (
                    <text
                      x={(x1 + x2) / 2}
                      y={(y1 + y2) / 2 - 6}
                      textAnchor="middle"
                      fontSize="11"
                      fill="var(--acc)"
                      fontFamily="var(--font-mono)"
                    >
                      {p.node.prob}
                    </text>
                  )}
                </g>
              )
            })}
          {placed.map((p, i) => (
            <g key={i}>
              <rect
                x={px(p.x) - 60}
                y={py(p.y) - 14}
                width="120"
                height="28"
                rx="6"
                fill="var(--bg-2)"
                stroke="var(--line)"
              />
              <text x={px(p.x)} y={py(p.y) + 4} textAnchor="middle" fontSize="12" fill="var(--fg-0)">
                {p.node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </Frame>
  )
}

export default function Exhibit({ exhibit }: { exhibit: ExhibitData }) {
  switch (exhibit.kind) {
    case 'table':
      return <Table ex={exhibit} />
    case 'chart':
      return <Chart ex={exhibit} />
    case 'distribution':
      return <Distribution ex={exhibit} />
    case 'tree':
      return <Tree ex={exhibit} />
  }
}
