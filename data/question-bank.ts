import type { Exhibit } from '@/data/mocks/types'
import { ethicsQuestions } from '@/data/questions/ethics'
import { ethicsAdvancedQuestions } from '@/data/questions/ethics-advanced'
import { quantQuestions } from '@/data/questions/quant'
import { quantAdvancedQuestions } from '@/data/questions/quant-advanced'
import { economicsQuestions } from '@/data/questions/economics'
import { economicsAdvancedQuestions } from '@/data/questions/economics-advanced'
import { fraQuestions } from '@/data/questions/fra'
import { fraAdvancedQuestions } from '@/data/questions/fra-advanced'
import { corporateFinanceAdvancedQuestions } from '@/data/questions/corporate-finance-advanced'
import { equityAdvancedQuestions } from '@/data/questions/equity-advanced'
import { fixedIncomeAdvancedQuestions } from '@/data/questions/fixed-income-advanced'
import { derivativesAdvancedQuestions } from '@/data/questions/derivatives-advanced'
import { alternativeInvestmentsAdvancedQuestions } from '@/data/questions/alternative-investments-advanced'
import { portfolioManagementAdvancedQuestions } from '@/data/questions/portfolio-management-advanced'
import { corporatePracticeQuestions } from '@/data/questions/corporate-practice'
import { equityPracticeQuestions } from '@/data/questions/equity-practice'
import { fixedIncomePracticeQuestions } from '@/data/questions/fixed-income-practice'
import { derivativesPracticeQuestions } from '@/data/questions/derivatives-practice'
import { alternativeInvestmentsPracticeQuestions } from '@/data/questions/alternative-investments-practice'
import { portfolioManagementPracticeQuestions } from '@/data/questions/portfolio-management-practice'
import { quantPracticeQuestions } from '@/data/questions/quant-practice'
import { topicwiseExtraByTopic } from '@/data/questions/topicwise-extra'
import { curriculum2027ByTopic } from '@/data/questions/curriculum-2027'
import { QUARANTINED_IDS } from '@/data/questions/quarantine'

export interface BankQuestion {
  id: string
  topic_id: string
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  correct_answer: string
  explanation: string
  difficulty: number
  exhibits?: Exhibit[]
}

// Banque de questions par matière (ids = table `topics` / data/curriculum.ts)
const fullBank: { [topicId: string]: BankQuestion[] } = {
  'ethical-standards': [...ethicsQuestions, ...ethicsAdvancedQuestions, ...(topicwiseExtraByTopic['ethical-standards'] ?? [])],
  'quantitative-methods': [...quantQuestions, ...quantAdvancedQuestions, ...quantPracticeQuestions, ...(topicwiseExtraByTopic['quantitative-methods'] ?? []), ...(curriculum2027ByTopic['quantitative-methods'] ?? [])],
  'economics': [...economicsQuestions, ...economicsAdvancedQuestions, ...(topicwiseExtraByTopic['economics'] ?? [])],
  'financial-statement-analysis': [...fraQuestions, ...fraAdvancedQuestions, ...(topicwiseExtraByTopic['financial-statement-analysis'] ?? [])],
  'corporate-issuers': [...corporateFinanceAdvancedQuestions, ...corporatePracticeQuestions, ...(topicwiseExtraByTopic['corporate-issuers'] ?? [])],
  'equity-investments': [...equityAdvancedQuestions, ...equityPracticeQuestions, ...(topicwiseExtraByTopic['equity-investments'] ?? []), ...(curriculum2027ByTopic['equity-investments'] ?? [])],
  'fixed-income': [...fixedIncomeAdvancedQuestions, ...fixedIncomePracticeQuestions, ...(topicwiseExtraByTopic['fixed-income'] ?? [])],
  'derivatives': [...derivativesAdvancedQuestions, ...derivativesPracticeQuestions, ...(topicwiseExtraByTopic['derivatives'] ?? [])],
  'alternative-investments': [...alternativeInvestmentsAdvancedQuestions, ...alternativeInvestmentsPracticeQuestions, ...(topicwiseExtraByTopic['alternative-investments'] ?? [])],
  'portfolio-management': [...portfolioManagementAdvancedQuestions, ...portfolioManagementPracticeQuestions, ...(topicwiseExtraByTopic['portfolio-management'] ?? [])],
}

// --- Répartition équilibrée des bonnes réponses -------------------------------------------
// Les questions ont été rédigées avec la bonne réponse majoritairement en A (près de 50 %) et
// rarement en C (10 %). L'examen blanc affiche les options dans l'ordre des fichiers : on répartit
// donc les bonnes réponses à parts égales entre A, B et C, de façon déterministe (même résultat
// à chaque chargement, côté serveur comme côté navigateur). Même méthode que les mocks.
type Letter = 'A' | 'B' | 'C'
const LETTERS: Letter[] = ['A', 'B', 'C']
const OPTION_KEY = { A: 'option_a', B: 'option_b', C: 'option_c' } as const

function seedFrom(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

// « Option B », « Options A and C »… : les lettres citées dans l'explication suivent l'échange
const LETTER_REF = /\b(?:Options?|Choices?|Answers?|Statements?)\s+\(?[ABC]\)?(?:\s*(?:,|and|or|&|\/)\s*\(?[ABC]\)?)*/gi

function remapLetters(text: string, map: Record<Letter, Letter>) {
  return text.replace(LETTER_REF, (span) => span.replace(/\b[ABC]\b/g, (l) => map[l as Letter]))
}

// Une option qui renvoie à d'autres options par leur lettre (« Both A and B ») perdrait son sens
// si on la déplaçait : ces questions gardent leur ordre d'origine.
const OPTION_CROSS_REF = /^(?:Both|Either|Neither|All|None)\b.*\b[ABC]\b\s*(?:,|and|or|&)\s*[ABC]\b|of the above/
const refersToOtherOptions = (q: BankQuestion): boolean =>
  [q.option_a, q.option_b, q.option_c].some((t) => OPTION_CROSS_REF.test(t))

function balanceAnswers(list: BankQuestion[], seed: string): BankQuestion[] {
  const targets = list.map((_, i) => LETTERS[i % 3])
  let s = seedFrom(seed)
  for (let i = targets.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0
    const j = s % (i + 1)
    ;[targets[i], targets[j]] = [targets[j], targets[i]]
  }
  return list.map((q, i) => {
    const from = q.correct_answer as Letter
    const to = targets[i]
    if (from === to || !LETTERS.includes(from) || refersToOtherOptions(q)) return q
    const swapped: BankQuestion = { ...q, correct_answer: to }
    swapped[OPTION_KEY[from]] = q[OPTION_KEY[to]]
    swapped[OPTION_KEY[to]] = q[OPTION_KEY[from]]
    const third = LETTERS.find((l) => l !== from && l !== to) as Letter
    const map = { [from]: to, [to]: from, [third]: third } as Record<Letter, Letter>
    swapped.explanation = remapLetters(q.explanation, map)
    return swapped
  })
}

// Banque servie à l'application : sans les questions en quarantaine (voir data/questions/quarantine.ts),
// avec les bonnes réponses réparties équitablement entre A, B et C
export const questionBank: { [topicId: string]: BankQuestion[] } = Object.fromEntries(
  Object.entries(fullBank).map(([topicId, list]) => [
    topicId,
    balanceAnswers(list.filter((q) => !QUARANTINED_IDS.has(q.id)), topicId),
  ]),
)
