// Every content type the studio knows. sanity.config.ts registers this list; a type that is not in
// it does not exist for the studio, even if its file is here.
//
// The files are sorted by kind, and each file is named after the type it defines (its `name`):
//   documents/  things editors see as lists in the studio and create, edit and publish on their own
//               (pages, footer, navbar, ...).
//   objects/    pieces that only exist inside a document (a position, a form, a translated text).
//   validation/ helpers for custom validation rules.
import localeString from './objects/localeString'
import localeBlock from './objects/localeBlock'
import localeImage from './objects/localeImage'
import imageWithLocaleAlt from './objects/imageWithLocaleAlt'
import availabilityPage from './documents/availabilityPage'
import contactPage from './documents/contactPage'
import footer from './documents/footerElements'
import benefitsSection from './objects/benefitsSection'
import joinSection from './objects/joinUsSection'
import joinUsPage from './documents/joinUsPage'
import positionButtons from './objects/joinUsNavButton'
import positionDescriptionSection from './objects/positionPreface'
import positionEl from './objects/positionEl'
import navBar from './documents/navBarProps'
import navElement from './objects/navElement'
import notFound from './documents/notFoundPage'
import dictionaryContactInfo from './objects/contactInfo'
import techCategory from './objects/techCategory'
import pageContent from './documents/pageProps'
import techInfo from './documents/techInfo'
import translationObjects from './documents/translationObject'
import guardianInfo from './documents/guardianInfo'
import joinEmailForm from './objects/joinEmailForm'
import joinEmailFormApi from './documents/joinEmailFormApi'

export const schemaTypes = [
  localeString,
  localeBlock,
  localeImage,
  imageWithLocaleAlt,
  availabilityPage,
  navBar,
  navElement,
  pageContent,
  notFound,
  footer,
  contactPage,
  dictionaryContactInfo,
  positionEl,
  benefitsSection,
  joinEmailForm,
  joinEmailFormApi,
  joinSection,
  joinUsPage,
  techCategory,
  techInfo,
  translationObjects,
  guardianInfo,
  positionButtons,
  positionDescriptionSection,
]
