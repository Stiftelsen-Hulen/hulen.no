// Image types, taken from the generated query result types (see index.ts in this folder). Every
// query fetches images the same way (IMAGE_ASSET in groqQueries.ts), so any of them would do.
import type {
  JOIN_US_PAGE_QUERY_RESULT,
  NAVIGATION_ELEMENTS_QUERY_RESULT,
  PAGE_PROPS_QUERY_RESULT,
} from '@/util/sanity/sanity.types'

// An image: its address, size and blurry previews (here taken from the join section's icon).
export type SanityImage = NonNullable<
  NonNullable<NonNullable<JOIN_US_PAGE_QUERY_RESULT>['joinSection']>['icon']
>

// An image with its description (alt text) in each language (here taken from the navbar logo).
export type SanityImageWithLocaleAlt = NonNullable<
  NonNullable<NAVIGATION_ELEMENTS_QUERY_RESULT>['navbarLogo']
>

// An image inserted into rich text (type localeImage), with one alt text and an optional link.
type RichTextItem = NonNullable<
  NonNullable<NonNullable<PAGE_PROPS_QUERY_RESULT>['locale']>['en']
>[number]
export type LocaleImage = Extract<RichTextItem, { _type: 'localeImage' }>
