/**
 * Globaly defined which languages are supported in application.
 */
export type SupportedLanguageTypes = 'en' | 'no'

/**
 * Globaly defined list of all languages are supported in application. Used so there is only one source of truth, extend this object if adding new languages to support.
 * Adding a language also means adding it to LOCALE_TEXT and RICH_TEXT in src/util/sanity/groqQueries.ts (the queries cannot read this list).
 */
export const supportedLanguages: SupportedLanguageTypes[] = ['en', 'no']

/**
 * True when the value is one of the supported languages. For text from Sanity that holds a
 * language code, such as the availability page's `language` field.
 */
export function isSupportedLanguage(value: unknown): value is SupportedLanguageTypes {
  return supportedLanguages.some((language) => language === value)
}
