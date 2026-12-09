import { defineQuery } from 'groq'

/**
 * What's this?
 * Sanity stores data in a so-called "lake". It's basically a json store, where you can put documents (expressed as objects).
 * The sanity client here uses GROQ  queries to access this data. (There are other ways to get the data too, ref: https://www.sanity.io/docs/datastore).
 * The queries filter the documents (objects), based on attributes and values.
 * Example value filtering: *[attributename == "somevalue"]
 * Example key filtering: *{ giveMeObjectsWithThisKey}
 * The query language returns only what you ask for. You can ask for all, or specific parts of the objects (with curly brace accessing syntax).
 * Check this out for detailed explanation about queries: https://www.sanity.io/docs/how-queries-work
 * Cheat sheet: https://www.sanity.io/docs/query-cheat-sheet
 *
 * How the queries in this file are written, so Sanity TypeGen can give each one a TypeScript type:
 * - Every query is wrapped in defineQuery(). TypeGen finds it and generates a type named after the
 *   constant: NOT_FOUND_PAGE_QUERY gets NOT_FOUND_PAGE_QUERY_RESULT in sanity.types.ts. The
 *   fetchers in apiFunctions.ts then get that type by themselves.
 * - After changing a query, run `pnpm --filter hulen_cms typegen` to update sanity.types.ts.
 * - Values that change are passed as parameters ($title, $identifier), never pasted into the text.
 * - The languages come from LOCALE_TEXT and RICH_TEXT below. TypeGen reads the query text without
 *   running any code, so the queries cannot use the supportedLanguages list (a .join() there would
 *   leave the query without a type). Adding a language means adding it to those two constants.
 * - Shared pieces of query text (LOCALE_TEXT, IMAGE_ASSET, RICH_TEXT) end in `as const`: that keeps
 *   their exact text in the TypeScript type, which the generated types need.
 *  */

// Translated text (a localeString): the text in every language. Used right after the field name:
// header${LOCALE_TEXT}.
const LOCALE_TEXT = '{en, no}' as const

// What every query fetches for an image: its address, its size, and two small blurry previews
// shown while it loads (blurHash and lqip). Used inside an image field: image{${IMAGE_ASSET}}.
const IMAGE_ASSET = 'asset->{url, metadata{blurHash, lqip, dimensions}}' as const

// Rich text (a localeBlock), in each language: the text blocks as they are, and for images inserted
// into the text (type localeImage) also the image data. Used right after the field name:
// description${RICH_TEXT}.
const RICH_TEXT = `{
  en[]{..., _type == "localeImage" => {Image{${IMAGE_ASSET}}}},
  no[]{..., _type == "localeImage" => {Image{${IMAGE_ASSET}}}}
}` as const

export const NAVIGATION_ELEMENTS_QUERY = defineQuery(`*[_type == "navBarProps"][0]{
  navElements[]{subUrl, title${LOCALE_TEXT}, subNavElements[]{subUrl, title${LOCALE_TEXT}}},
  navbarLogo{${IMAGE_ASSET}, altText${LOCALE_TEXT}}
}`)

export const NOT_FOUND_PAGE_QUERY = defineQuery(`*[_type == "notFoundPage"][0]{
  infotext${LOCALE_TEXT},
  backbuttonlabel${LOCALE_TEXT},
  notFoundImage{${IMAGE_ASSET}, altText${LOCALE_TEXT}}
}`)

export const FOOTER_ELEMENTS_QUERY = defineQuery(`*[_type == "footerElements"] | order(sortOrder){
  sortOrder,
  footerElement${RICH_TEXT}
}`)

export const CONTACT_PAGE_QUERY = defineQuery(`*[_type == "contactPage"][0]{
  contactList[]{name, phone, email, title${LOCALE_TEXT}},
  booking{title${LOCALE_TEXT}, email},
  headerInfoBlock${RICH_TEXT}
}`)

export const JOIN_US_PAGE_QUERY = defineQuery(`*[_type == "joinUsPage"][0]{
  benefitsSection{
    content${RICH_TEXT},
    header${LOCALE_TEXT},
    descImage{${IMAGE_ASSET}},
  },
  ingress${RICH_TEXT},
  joinSection{
    content${RICH_TEXT},
    email,
    emailPreface${LOCALE_TEXT},
    header${LOCALE_TEXT},
    icon{${IMAGE_ASSET}},
  },
  positionPreface{
    header${LOCALE_TEXT},
    content${RICH_TEXT},
    descImage{${IMAGE_ASSET}},
  },
  navigationButtons[]{label${LOCALE_TEXT}, section},
  pageTitle${LOCALE_TEXT},
  positions[]{
    title${LOCALE_TEXT},
    category,
    onelinerDescription${LOCALE_TEXT},
    description${RICH_TEXT},
    descImage{${IMAGE_ASSET}, altText${LOCALE_TEXT}}
  },
  joinEmailForm{
    relevantInfoFormLabel${LOCALE_TEXT},
    nameFormLabel${LOCALE_TEXT},
    ageFormLabel${LOCALE_TEXT},
    phoneFormLabel${LOCALE_TEXT},
    emailFormLabel${LOCALE_TEXT},
    emailFormTitle${LOCALE_TEXT},
    jobFormLabel${LOCALE_TEXT},
  }
}`)

// Read by the join form's email route (api/contact-email). Its "emailForm" part reads the old
// document type joinEmailFormApiResponse, which has no schema in the studio any more (bug B1), so
// TypeGen would type its texts as always empty. TypeGen skips this query (the comment right above
// it), and apiFunctions.ts uses the hand-written JoinFormEmailApi type. Fixed in CMS cleanup step 4.
// @sanity-typegen-ignore
export const JOIN_EMAIL_FORM_API_QUERY = defineQuery(`{
  "positionsWrapper": *[_type == "joinUsPage"][0]{
    positions[]{title${LOCALE_TEXT}}
  },
  "emailForm": *[_type == "joinEmailFormApiResponse"][0]{
    emailResponseStatus{
      success${LOCALE_TEXT},
      error${LOCALE_TEXT}
    }
  }
}`)

export const TECH_INFO_PAGE_QUERY = defineQuery(`*[_type == "techInfo"][0]{
  categories[]{entries[], category},
  email,
  emailDescription${LOCALE_TEXT},
  header${LOCALE_TEXT},
}`)

// $identifier: which translation to fetch, passed by getTranslationObject(identifier).
export const TRANSLATION_OBJECT_QUERY = defineQuery(
  `*[_type == "translationObject" && identifier == $identifier][0]{identifier, content${LOCALE_TEXT}}`,
)

export const GUARDIAN_INFO_PAGE_QUERY = defineQuery(`*[_type == "guardianInfo"][0]{
  header${LOCALE_TEXT},
  intro${RICH_TEXT},
  subHeading${LOCALE_TEXT},
  description${RICH_TEXT},
  guardianImage{${IMAGE_ASSET}, altText${LOCALE_TEXT}}
}`)

// $title: which page to fetch ("home" or "aboutUs"), passed by the fetchers.
export const PAGE_PROPS_QUERY = defineQuery(
  `*[_type == "pageProps" && title == $title][0]{..., locale${RICH_TEXT}}`,
)

// One document per language. Its rich text is a plain list (not a localeBlock), with images of
// type "image" in it.
export const AVAILABILITY_PAGE_QUERY = defineQuery(`*[_type == "availabilityPage"]{
  language,
  title,
  content[]{
    ...,
    _type == "image" => {..., ${IMAGE_ASSET}}
  }
}`)
