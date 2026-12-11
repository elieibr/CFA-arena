import type { Mock } from './types'
import { FREE_ACCESS } from '@/lib/access'
import { quantMockA } from './quantitative-methods'
import { quantMockB } from './quantitative-methods-b'
import { quantMockC } from './quantitative-methods-c'
import { quantMockD } from './quantitative-methods-d'

export type { Mock, MockQuestion, Exhibit, Choice } from './types'
export { SECONDS_PER_QUESTION } from './types'

export { MOCK_IDS } from './types-public'

// Mocks disponibles par matière (ids = data/curriculum.ts)
export const mocksByTopic: Record<string, Mock[]> = {
  'quantitative-methods': [quantMockA, quantMockB, quantMockC, quantMockD],
}

export function getMock(topicId: string, mockId: string): Mock | undefined {
  return mocksByTopic[topicId]?.find((m) => m.id === mockId.toUpperCase())
}

// Le mock A de chaque matière est ouvert à tous ; B, C et D sont réservés au Pro,
// sauf pendant la phase de test (FREE_ACCESS) où tout est gratuit.
export function isFreeMock(mockId: string): boolean {
  return FREE_ACCESS || mockId.toUpperCase() === 'A'
}
