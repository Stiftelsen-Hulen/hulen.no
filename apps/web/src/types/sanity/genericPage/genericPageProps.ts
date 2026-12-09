// The home and about pages (PAGE_PROPS_QUERY). See index.ts in this folder.
import type { PAGE_PROPS_QUERY_RESULT } from '@/util/sanity/sanity.types'

export type GenericPageProps = NonNullable<PAGE_PROPS_QUERY_RESULT>

// Rich text in each language: { en: [...], no: [...] }. Every rich-text field is fetched the same
// way (RICH_TEXT in groqQueries.ts), so this type fits all of them.
export type LocalePortableTextBlock = NonNullable<GenericPageProps['locale']>
