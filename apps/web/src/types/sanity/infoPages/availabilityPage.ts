// The availability page (AVAILABILITY_PAGE_QUERY): one document per language. See index.ts in this
// folder.
import type { LanguageOptions } from '@/types/language'
import type { AVAILABILITY_PAGE_QUERY_RESULT } from '@/util/sanity/sanity.types'

export type AvailabilityPageDocument = AVAILABILITY_PAGE_QUERY_RESULT[number]

// Not a query result: getAvailabilityPageContent() builds this from the documents, by language.
export type AvailabilityPageContent = Partial<Record<LanguageOptions, AvailabilityPageDocument>>
