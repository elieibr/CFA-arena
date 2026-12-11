import type { Choice, Exhibit, Mock, MockQuestion } from './types'

const LETTERS: Choice[] = ['A', 'B', 'C']

// Fabrique de questions compacte : évite de répéter les ids et la structure dans chaque fichier.
// Usage : const q = questionFactory('eth', 'A') ; q(1, reading, stem, [a, b, c], 'B', explication)
export function questionFactory(prefix: string, mockId: string) {
  return (
    n: number,
    reading: string,
    stem: string,
    options: [string, string, string],
    answer: Choice,
    explanation: string,
    exhibits?: Exhibit[]
  ): MockQuestion => ({
    id: `${prefix}-mock-${mockId.toLowerCase()}-${String(n).padStart(2, '0')}`,
    reading,
    stem,
    options,
    answer,
    explanation,
    ...(exhibits ? { exhibits } : {}),
  })
}

// Graine numérique stable à partir d'un texte
function seedFrom(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

// Répartit les bonnes réponses à parts égales entre A, B et C, dans un ordre pseudo-aléatoire
// mais déterministe (même résultat à chaque chargement, côté serveur comme côté navigateur).
// La bonne réponse est échangée avec l'option qui occupe la position cible.
function balanceAnswers(questions: MockQuestion[], seed: string): MockQuestion[] {
  const targets = questions.map((_, i) => LETTERS[i % 3])
  let s = seedFrom(seed)
  for (let i = targets.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0
    const j = s % (i + 1)
    ;[targets[i], targets[j]] = [targets[j], targets[i]]
  }
  return questions.map((q, i) => {
    const from = LETTERS.indexOf(q.answer)
    const to = LETTERS.indexOf(targets[i])
    if (from === to) return q
    const options = [...q.options] as [string, string, string]
    ;[options[from], options[to]] = [options[to], options[from]]
    return { ...q, options, answer: targets[i] }
  })
}

export function mock(topicId: string, id: string, title: string, questions: MockQuestion[]): Mock {
  return { id, topicId, title: `${title}, Mock ${id}`, questions: balanceAnswers(questions, `${topicId}/${id}`) }
}
