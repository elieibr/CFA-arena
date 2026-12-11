import type { Mock } from './types'
import { FREE_ACCESS } from '@/lib/access'
import { quantMockA } from './quantitative-methods'
import { quantMockB } from './quantitative-methods-b'
import { quantMockC } from './quantitative-methods-c'
import { quantMockD } from './quantitative-methods-d'
import { ethicsMockA, ethicsMockB, ethicsMockC, ethicsMockD } from './ethics'
import { economicsMockA, economicsMockB, economicsMockC, economicsMockD } from './economics'
import { fsaMockA, fsaMockB, fsaMockC, fsaMockD } from './fsa'
import { corporateMockA, corporateMockB, corporateMockC, corporateMockD } from './corporate-issuers'
import { equityMockA, equityMockB, equityMockC, equityMockD } from './equity'
import { fixedIncomeMockA, fixedIncomeMockB, fixedIncomeMockC, fixedIncomeMockD } from './fixed-income'
import { derivativesMockA, derivativesMockB, derivativesMockC, derivativesMockD } from './derivatives'
import { alternativesMockA, alternativesMockB, alternativesMockC, alternativesMockD } from './alternatives'
import { pmMockA, pmMockB, pmMockC, pmMockD } from './portfolio-management'

export type { Mock, MockQuestion, Exhibit, Choice } from './types'
export { SECONDS_PER_QUESTION } from './types'

export { MOCK_IDS } from './types-public'

// Mocks disponibles par matière (ids = data/curriculum.ts)
export const mocksByTopic: Record<string, Mock[]> = {
  'ethical-standards': [ethicsMockA, ethicsMockB, ethicsMockC, ethicsMockD],
  'quantitative-methods': [quantMockA, quantMockB, quantMockC, quantMockD],
  economics: [economicsMockA, economicsMockB, economicsMockC, economicsMockD],
  'financial-statement-analysis': [fsaMockA, fsaMockB, fsaMockC, fsaMockD],
  'corporate-issuers': [corporateMockA, corporateMockB, corporateMockC, corporateMockD],
  'equity-investments': [equityMockA, equityMockB, equityMockC, equityMockD],
  'fixed-income': [fixedIncomeMockA, fixedIncomeMockB, fixedIncomeMockC, fixedIncomeMockD],
  derivatives: [derivativesMockA, derivativesMockB, derivativesMockC, derivativesMockD],
  'alternative-investments': [alternativesMockA, alternativesMockB, alternativesMockC, alternativesMockD],
  'portfolio-management': [pmMockA, pmMockB, pmMockC, pmMockD],
}

export function getMock(topicId: string, mockId: string): Mock | undefined {
  return mocksByTopic[topicId]?.find((m) => m.id === mockId.toUpperCase())
}

// Le mock A de chaque matière est ouvert à tous ; B, C et D sont réservés au Pro,
// sauf pendant la phase de test (FREE_ACCESS) où tout est gratuit.
export function isFreeMock(mockId: string): boolean {
  return FREE_ACCESS || mockId.toUpperCase() === 'A'
}
