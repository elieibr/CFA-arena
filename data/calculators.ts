// Calculatrices interactives par matière. Les taux sont saisis en % et convertis ici.

export interface CalcInput {
  key: string
  label: string
  default: number
  step?: number
  hint?: string
}

export interface CalcResult {
  label: string
  value: number
  kind: 'number' | 'percent' | 'money' | 'years'
}

export interface Calculator {
  id: string
  name: string
  description: string
  inputs: CalcInput[]
  compute: (v: Record<string, number>) => CalcResult[]
}

const pct = (x: number) => x / 100
const num = (label: string, value: number): CalcResult => ({ label, value, kind: 'number' })
const money = (label: string, value: number): CalcResult => ({ label, value, kind: 'money' })
const percent = (label: string, valueFraction: number): CalcResult => ({ label, value: valueFraction * 100, kind: 'percent' })
const years = (label: string, value: number): CalcResult => ({ label, value, kind: 'years' })

// ───────── Prix et durée d'une obligation (utilisé aussi pour les tests) ─────────
export function bondMetrics(face: number, couponRatePct: number, ytmPct: number, yearsToMat: number, freq: number) {
  const n = Math.round(yearsToMat * freq)
  const c = (face * pct(couponRatePct)) / freq
  const y = pct(ytmPct) / freq
  let price = 0
  let weighted = 0
  let convexSum = 0
  for (let t = 1; t <= n; t++) {
    const cf = c + (t === n ? face : 0)
    const pv = cf / Math.pow(1 + y, t)
    price += pv
    weighted += t * pv
    convexSum += (cf * t * (t + 1)) / Math.pow(1 + y, t + 2)
  }
  const macaulay = weighted / price / freq
  const modified = macaulay / (1 + y)
  const convexity = convexSum / price / (freq * freq)
  return { price, macaulay, modified, convexity }
}

export const calculators: Record<string, Calculator[]> = {
  'quantitative-methods': [
    {
      id: 'tvm', name: 'Valeur future et valeur actuelle',
      description: 'Capitalise ou actualise un montant unique, avec m capitalisations par an.',
      inputs: [
        { key: 'pv', label: 'Montant actuel (PV)', default: 1000 },
        { key: 'r', label: 'Taux annuel nominal (%)', default: 5, step: 0.1 },
        { key: 'n', label: 'Années (N)', default: 10 },
        { key: 'm', label: 'Capitalisations par an (m)', default: 1, hint: '1 annuelle, 4 trimestrielle, 12 mensuelle' },
      ],
      compute: ({ pv, r, n, m }) => {
        const i = pct(r) / m
        const fv = pv * Math.pow(1 + i, m * n)
        return [money('Valeur future (FV)', fv), percent('Taux effectif annuel (EAR)', Math.pow(1 + i, m) - 1), money('Valeur future, capitalisation continue', pv * Math.exp(pct(r) * n))]
      },
    },
    {
      id: 'annuity', name: 'Annuité',
      description: 'Valeur actuelle et valeur future d\'une série de flux constants.',
      inputs: [
        { key: 'a', label: 'Flux par période (A)', default: 1000 },
        { key: 'r', label: 'Taux par période (%)', default: 5, step: 0.1 },
        { key: 'n', label: 'Nombre de périodes (N)', default: 10 },
      ],
      compute: ({ a, r, n }) => {
        const i = pct(r)
        const pv = i === 0 ? a * n : (a * (1 - Math.pow(1 + i, -n))) / i
        const fv = pv * Math.pow(1 + i, n)
        return [money('PV (fin de période)', pv), money('FV (fin de période)', fv), money('PV (début de période, annuity due)', pv * (1 + i))]
      },
    },
    {
      id: 'stats', name: 'Statistiques d\'une série',
      description: 'Moyenne, variance, écart-type et coefficient de variation de 5 valeurs (rendements en %).',
      inputs: [
        { key: 'x1', label: 'Valeur 1', default: 10 }, { key: 'x2', label: 'Valeur 2', default: -4 },
        { key: 'x3', label: 'Valeur 3', default: 7 }, { key: 'x4', label: 'Valeur 4', default: 12 },
        { key: 'x5', label: 'Valeur 5', default: 3 },
      ],
      compute: (v) => {
        const xs = [v.x1, v.x2, v.x3, v.x4, v.x5]
        const n = xs.length
        const mean = xs.reduce((a, b) => a + b, 0) / n
        const ss = xs.reduce((a, b) => a + (b - mean) ** 2, 0)
        const s2 = ss / (n - 1)
        const s = Math.sqrt(s2)
        const geo = Math.pow(xs.reduce((a, b) => a * (1 + b / 100), 1), 1 / n) - 1
        return [num('Moyenne arithmétique', mean), num('Variance (échantillon)', s2), num('Écart-type (échantillon)', s), num('Coefficient de variation', mean === 0 ? NaN : s / mean), percent('Moyenne géométrique (valeurs lues en %)', geo)]
      },
    },
  ],

  'fixed-income': [
    {
      id: 'bond', name: 'Prix, durée et convexité d\'une obligation',
      description: 'Obligation à coupons fixes, nominal remboursé à l\'échéance.',
      inputs: [
        { key: 'face', label: 'Nominal', default: 100 },
        { key: 'c', label: 'Taux de coupon annuel (%)', default: 5, step: 0.1 },
        { key: 'y', label: 'Rendement à l\'échéance, YTM (%)', default: 4, step: 0.1 },
        { key: 'n', label: 'Années jusqu\'à l\'échéance', default: 10 },
        { key: 'f', label: 'Coupons par an', default: 2, hint: '1 annuel, 2 semestriel' },
      ],
      compute: ({ face, c, y, n, f }) => {
        const b = bondMetrics(face, c, y, n, f)
        return [money('Prix', b.price), years('Durée de Macaulay', b.macaulay), years('Durée modifiée', b.modified), num('Convexité', b.convexity), percent('Variation de prix pour +1 % de rendement (durée + convexité)', -b.modified * 0.01 + 0.5 * b.convexity * 0.0001)]
      },
    },
    {
      id: 'fwd-rate', name: 'Taux forward implicite',
      description: 'Déduit le taux forward entre deux dates à partir de deux taux zéro-coupon.',
      inputs: [
        { key: 'za', label: 'Taux spot à A ans (%)', default: 3, step: 0.1 },
        { key: 'a', label: 'A (années)', default: 2 },
        { key: 'zb', label: 'Taux spot à B ans (%)', default: 4, step: 0.1 },
        { key: 'b', label: 'B (années, > A)', default: 5 },
      ],
      compute: ({ za, a, zb, b }) => {
        const f = Math.pow(Math.pow(1 + pct(zb), b) / Math.pow(1 + pct(za), a), 1 / (b - a)) - 1
        return [percent(`Taux forward ${a}a → ${b}a`, f)]
      },
    },
  ],

  'corporate-issuers': [
    {
      id: 'wacc', name: 'WACC',
      description: 'Coût moyen pondéré du capital, avec CAPM pour les fonds propres.',
      inputs: [
        { key: 'e', label: 'Capitaux propres, valeur de marché (E)', default: 600 },
        { key: 'd', label: 'Dette, valeur de marché (D)', default: 400 },
        { key: 'rf', label: 'Taux sans risque (%)', default: 3, step: 0.1 },
        { key: 'beta', label: 'Bêta', default: 1.2, step: 0.05 },
        { key: 'mrp', label: 'Prime de risque du marché (%)', default: 5, step: 0.1 },
        { key: 'rd', label: 'Coût de la dette avant impôt (%)', default: 5, step: 0.1 },
        { key: 't', label: 'Taux d\'imposition (%)', default: 25 },
      ],
      compute: ({ e, d, rf, beta, mrp, rd, t }) => {
        const re = pct(rf) + beta * pct(mrp)
        const v = e + d
        return [percent('Coût des fonds propres (CAPM)', re), percent('Coût de la dette après impôt', pct(rd) * (1 - pct(t))), percent('WACC', (e / v) * re + (d / v) * pct(rd) * (1 - pct(t)))]
      },
    },
    {
      id: 'leverage', name: 'Seuil de rentabilité et leviers',
      description: 'Quantité d\'équilibre et degrés de levier d\'exploitation, financier et total.',
      inputs: [
        { key: 'q', label: 'Quantité vendue (Q)', default: 10000 },
        { key: 'p', label: 'Prix unitaire (P)', default: 20 },
        { key: 'v', label: 'Coût variable unitaire (V)', default: 12 },
        { key: 'f', label: 'Coûts fixes (F)', default: 40000 },
        { key: 'i', label: 'Intérêts', default: 10000 },
      ],
      compute: ({ q, p, v, f, i }) => {
        const ebit = q * (p - v) - f
        const dol = (q * (p - v)) / ebit
        const dfl = ebit / (ebit - i)
        return [num('Quantité d\'équilibre (Q_BE)', f / (p - v)), money('EBIT', ebit), num('DOL', dol), num('DFL', dfl), num('DTL', dol * dfl)]
      },
    },
  ],

  'equity-investments': [
    {
      id: 'gordon', name: 'Modèle de Gordon et P/E justifié',
      description: 'Valeur d\'une action à croissance de dividende stable.',
      inputs: [
        { key: 'd0', label: 'Dividende actuel (D₀)', default: 2, step: 0.05 },
        { key: 'r', label: 'Rendement exigé (%)', default: 9, step: 0.1 },
        { key: 'g', label: 'Croissance (%)', default: 4, step: 0.1 },
        { key: 'eps1', label: 'BPA attendu à 1 an (E₁)', default: 4, step: 0.05 },
      ],
      compute: ({ d0, r, g, eps1 }) => {
        const d1 = d0 * (1 + pct(g))
        const v = d1 / (pct(r) - pct(g))
        return [money('Valeur intrinsèque (V₀)', v), num('Dividende suivant (D₁)', d1), num('P/E justifié (P₀/E₁)', v / eps1), percent('Taux de rétention implicite', 1 - d1 / eps1)]
      },
    },
  ],

  'portfolio-management': [
    {
      id: 'perf', name: 'Ratios de performance',
      description: 'Sharpe, Treynor, alpha de Jensen, M² et information ratio.',
      inputs: [
        { key: 'rp', label: 'Rendement du portefeuille (%)', default: 12, step: 0.1 },
        { key: 'rf', label: 'Taux sans risque (%)', default: 3, step: 0.1 },
        { key: 'sp', label: 'Écart-type du portefeuille (%)', default: 15, step: 0.1 },
        { key: 'bp', label: 'Bêta du portefeuille', default: 1.1, step: 0.05 },
        { key: 'rm', label: 'Rendement du marché (%)', default: 10, step: 0.1 },
        { key: 'sm', label: 'Écart-type du marché (%)', default: 14, step: 0.1 },
        { key: 'te', label: 'Tracking error (%)', default: 4, step: 0.1 },
      ],
      compute: ({ rp, rf, sp, bp, rm, sm, te }) => {
        const sharpe = (rp - rf) / sp
        return [num('Sharpe', sharpe), num('Treynor (en %)', (rp - rf) / bp), percent('Alpha de Jensen', pct(rp - (rf + bp * (rm - rf)))), percent('M²', pct(rf + sharpe * sm - rm)), num('Information ratio', te === 0 ? NaN : (rp - rm) / te)]
      },
    },
    {
      id: 'port2', name: 'Portefeuille à deux actifs',
      description: 'Rendement attendu et risque, en fonction de la corrélation.',
      inputs: [
        { key: 'w1', label: 'Poids de l\'actif 1 (%)', default: 60 },
        { key: 'r1', label: 'Rendement attendu 1 (%)', default: 8, step: 0.1 },
        { key: 's1', label: 'Écart-type 1 (%)', default: 15, step: 0.1 },
        { key: 'r2', label: 'Rendement attendu 2 (%)', default: 4, step: 0.1 },
        { key: 's2', label: 'Écart-type 2 (%)', default: 6, step: 0.1 },
        { key: 'rho', label: 'Corrélation (ρ)', default: 0.3, step: 0.05 },
      ],
      compute: ({ w1, r1, s1, r2, s2, rho }) => {
        const a = w1 / 100
        const b = 1 - a
        const v = a * a * s1 * s1 + b * b * s2 * s2 + 2 * a * b * rho * s1 * s2
        return [percent('Rendement attendu', pct(a * r1 + b * r2)), num('Variance (en %²)', v), percent('Écart-type', pct(Math.sqrt(Math.max(v, 0)))), num('Poids de l\'actif 2 (%)', b * 100)]
      },
    },
  ],

  derivatives: [
    {
      id: 'fwd', name: 'Prix à terme et parité call-put',
      description: 'Prix forward sans revenu, et prix du put déduit de la parité.',
      inputs: [
        { key: 's', label: 'Prix spot (S₀)', default: 100 },
        { key: 'r', label: 'Taux sans risque (%)', default: 4, step: 0.1 },
        { key: 't', label: 'Échéance (années)', default: 1, step: 0.25 },
        { key: 'x', label: 'Prix d\'exercice (X)', default: 100 },
        { key: 'c', label: 'Prix du call (c₀)', default: 8, step: 0.05 },
      ],
      compute: ({ s, r, t, x, c }) => {
        const df = Math.pow(1 + pct(r), -t)
        return [money('Prix à terme F₀(T)', s / df), money('Put européen (parité call-put)', c + x * df - s)]
      },
    },
  ],

  'financial-statement-analysis': [
    {
      id: 'dupont', name: 'Décomposition DuPont',
      description: 'ROE en 3 composantes, à partir des états financiers.',
      inputs: [
        { key: 'ni', label: 'Résultat net', default: 120 },
        { key: 'rev', label: 'Chiffre d\'affaires', default: 1500 },
        { key: 'assets', label: 'Actifs totaux moyens', default: 1000 },
        { key: 'eq', label: 'Capitaux propres moyens', default: 500 },
      ],
      compute: ({ ni, rev, assets, eq }) => [percent('Marge nette', ni / rev), num('Rotation des actifs', rev / assets), num('Levier financier', assets / eq), percent('ROE', (ni / rev) * (rev / assets) * (assets / eq)), percent('ROA', ni / assets)],
    },
    {
      id: 'ccc', name: 'Cycle de conversion de trésorerie',
      description: 'Jours de stock, de créances et de dettes fournisseurs.',
      inputs: [
        { key: 'cogs', label: 'Coût des ventes (COGS)', default: 900 },
        { key: 'rev', label: 'Chiffre d\'affaires', default: 1500 },
        { key: 'inv', label: 'Stocks moyens', default: 150 },
        { key: 'rec', label: 'Créances moyennes', default: 200 },
        { key: 'pay', label: 'Dettes fournisseurs moyennes', default: 100 },
      ],
      compute: ({ cogs, rev, inv, rec, pay }) => {
        const dio = (inv / cogs) * 365
        const dso = (rec / rev) * 365
        const dpo = (pay / cogs) * 365
        return [years('DIO (jours de stock)', dio), years('DSO (jours de créances)', dso), years('DPO (jours de dettes)', dpo), years('Cycle de conversion (jours)', dio + dso - dpo)]
      },
    },
  ],

  economics: [
    {
      id: 'fx', name: 'Taux de change à terme',
      description: 'Parité des taux d\'intérêt couverte. Cotation A/B : A par unité de B.',
      inputs: [
        { key: 's', label: 'Taux spot A/B', default: 1.1, step: 0.0001 },
        { key: 'ra', label: 'Taux sans risque de A (%)', default: 4, step: 0.1 },
        { key: 'rb', label: 'Taux sans risque de B (%)', default: 2, step: 0.1 },
        { key: 't', label: 'Horizon (années)', default: 1, step: 0.25 },
      ],
      compute: ({ s, ra, rb, t }) => {
        const f = s * Math.pow((1 + pct(ra)) / (1 + pct(rb)), t)
        return [num('Taux à terme A/B', f), num('Points forward (F − S)', f - s)]
      },
    },
  ],

  'alternative-investments': [
    {
      id: 'cap', name: 'Immobilier : valeur par capitalisation directe',
      description: 'Valeur d\'un bien à partir du NOI et du cap rate, avec couverture de la dette.',
      inputs: [
        { key: 'noi', label: 'NOI de la prochaine année', default: 120000 },
        { key: 'cap', label: 'Cap rate (%)', default: 6, step: 0.1 },
        { key: 'ds', label: 'Service annuel de la dette', default: 80000 },
      ],
      compute: ({ noi, cap, ds }) => [money('Valeur du bien', noi / pct(cap)), num('DSCR', noi / ds)],
    },
    {
      id: 'pe', name: 'Capital-investissement : multiples',
      description: 'MOIC, DPI, RVPI et TVPI.',
      inputs: [
        { key: 'paid', label: 'Capital appelé', default: 100 },
        { key: 'dist', label: 'Distributions cumulées', default: 60 },
        { key: 'nav', label: 'Valeur résiduelle (NAV)', default: 90 },
      ],
      compute: ({ paid, dist, nav }) => [num('DPI', dist / paid), num('RVPI', nav / paid), num('TVPI / MOIC', (dist + nav) / paid)],
    },
  ],
}
