// Every content type the studio knows. sanity.config.ts registers this list; a type that is not in
// it does not exist for the studio, even if its file is here.
//
// The files are sorted by kind, and each file is named after the type it defines (its `name`):
//   documents/  things editors see as lists in the studio and create, edit and publish on their own
//               (pages, footer, navbar, ...).
//   objects/    pieces that only exist inside a document (a position, a form, a translated text).
//   validation/ helpers for custom validation rules.
//
// Each file exports its type under the type's name, wrapped in defineType. Every field is wrapped in
// defineField and every list item in defineArrayMember. They change nothing when the studio runs;
// they let TypeScript check the schema, so a misspelled option (`desciption`) is an error in your
// editor and in `pnpm --filter hulen_cms typecheck`, instead of being silently ignored.
import { localeString } from './objects/localeString'
import { localeBlock } from './objects/localeBlock'
import { localeImage } from './objects/localeImage'
import { imageWithLocaleAlt } from './objects/imageWithLocaleAlt'
import { availabilityPage } from './documents/availabilityPage'
import { contactPage } from './documents/contactPage'
import { footerElements } from './documents/footerElements'
import { benefitsSection } from './objects/benefitsSection'
import { joinUsSection } from './objects/joinUsSection'
import { joinUsPage } from './documents/joinUsPage'
import { joinUsNavButton } from './objects/joinUsNavButton'
import { positionPreface } from './objects/positionPreface'
import { positionEl } from './objects/positionEl'
import { navBarProps } from './documents/navBarProps'
import { navElement } from './objects/navElement'
import { notFoundPage } from './documents/notFoundPage'
import { contactInfo } from './objects/contactInfo'
import { techCategory } from './objects/techCategory'
import { pageProps } from './documents/pageProps'
import { techInfo } from './documents/techInfo'
import { translationObject } from './documents/translationObject'
import { guardianInfo } from './documents/guardianInfo'
import { joinEmailForm } from './objects/joinEmailForm'
import { joinEmailFormApi } from './documents/joinEmailFormApi'

export const schemaTypes = [
  localeString,
  localeBlock,
  localeImage,
  imageWithLocaleAlt,
  availabilityPage,
  navBarProps,
  navElement,
  pageProps,
  notFoundPage,
  footerElements,
  contactPage,
  contactInfo,
  positionEl,
  benefitsSection,
  joinEmailForm,
  joinEmailFormApi,
  joinUsSection,
  joinUsPage,
  techCategory,
  techInfo,
  translationObject,
  guardianInfo,
  joinUsNavButton,
  positionPreface,
]
