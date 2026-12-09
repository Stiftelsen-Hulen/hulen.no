import type { LanguageOptions } from '@/types/language'

/**
 * Translated text from Sanity ({ en, no }) in the chosen language, or '' when it is empty.
 *
 * Any field in Sanity can be empty: an editor has not filled it in yet, or not in this language.
 * Reading it as field[language] then crashes the page, so read translated text like this:
 *
 *   localized(content.header, language)
 *
 * If empty texts should later fall back to Norwegian, this is the one place to change.
 */
export function localized(
  field: Partial<Record<LanguageOptions, string | null>> | null | undefined,
  language: LanguageOptions,
): string {
  return field?.[language] ?? ''
}
