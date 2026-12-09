import type { JoinUsSanityContent } from './joinUsPageContent'

export type Position = NonNullable<JoinUsSanityContent['positions']>[number]

export type PositionShiftType = NonNullable<Position['category']>
