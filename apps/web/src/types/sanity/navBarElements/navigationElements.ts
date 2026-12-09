// The navigation bar (NAVIGATION_ELEMENTS_QUERY). See index.ts in this folder.
import type { NAVIGATION_ELEMENTS_QUERY_RESULT } from '@/util/sanity/sanity.types'

export type SanityNavBarContent = NonNullable<NAVIGATION_ELEMENTS_QUERY_RESULT>

// One menu item, with its dropdown items (subNavElements) if it has any.
export type SanityNavElement = NonNullable<SanityNavBarContent['navElements']>[number]

// One item in a dropdown: a link and a title. A menu item fits here too, so components that only
// show a link take this type.
export type SanityNavSubElement = NonNullable<SanityNavElement['subNavElements']>[number]
