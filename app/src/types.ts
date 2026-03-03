export interface PatternInfo {
  id: number
  patternName: string
  roomTitle: string
  subtitle: string
  difficulty: 1 | 2 | 3
  description: string
  mechanism: string
  realExamples: string[]
  legalNotes: string
  avoidTips: string[]
}

export type Screen = 'welcome' | 'gallery' | 'exhibit' | 'results'

export interface ExhibitResult {
  patternId: number
  fellForIt: boolean
}

export interface ExhibitProps {
  onComplete: (fellForIt: boolean) => void
}
