// Format des mocks par matière (questions originales CharterPath).
// Les textes acceptent du LaTeX inline `$...$` et en bloc `$$...$$` (rendu KaTeX).

export type Choice = 'A' | 'B' | 'C'

export type TableExhibit = {
  kind: 'table'
  title?: string
  columns: string[]
  rows: (string | number)[][]
  // Alignement par colonne (par défaut : 1re colonne à gauche, les autres à droite)
  align?: ('left' | 'right' | 'center')[]
  note?: string
}

export type ChartSeries = {
  name: string
  points: [number, number][]
}

export type ChartExhibit = {
  kind: 'chart'
  title?: string
  type: 'line' | 'scatter' | 'bar'
  xLabel: string
  yLabel: string
  series: ChartSeries[]
  // Barres : libellés des catégories (les x des points sont alors des index 0..n-1)
  categories?: string[]
  // Droite ajustée tracée sur un nuage de points : y = intercept + slope * x
  fit?: { intercept: number; slope: number; label?: string }
  valueSuffix?: string
  showValues?: boolean
  // Axe des x en entiers sans séparateur de milliers (années)
  xIntegers?: boolean
  // Courbes : masquer les points (densités, courbes lissées)
  hideDots?: boolean
  note?: string
}

// Densité normale avec zones ombrées (tests d'hypothèse, intervalles)
export type DistributionExhibit = {
  kind: 'distribution'
  title?: string
  mean: number
  sd: number
  xLabel?: string
  shade: { from: number; to: number }[]
  markers?: { x: number; label: string; dashed?: boolean }[]
  note?: string
}

// Arbre de probabilités : chaque noeud porte la probabilité de la branche qui y mène
export type TreeNode = {
  label: string
  prob?: string
  children?: TreeNode[]
}

export type TreeExhibit = {
  kind: 'tree'
  title?: string
  root: TreeNode
  note?: string
}

export type Exhibit = TableExhibit | ChartExhibit | DistributionExhibit | TreeExhibit

export type MockQuestion = {
  id: string
  stem: string
  exhibits?: Exhibit[]
  options: [string, string, string]
  answer: Choice
  explanation: string
  reading: string
}

export type Mock = {
  id: string // 'A' | 'B' | 'C' | 'D'
  topicId: string
  title: string
  questions: MockQuestion[]
}

// Temps conseillé par question à l'examen
export const SECONDS_PER_QUESTION = 90
