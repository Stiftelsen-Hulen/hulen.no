// The languages the content is written in. The shared types in objects/ (localeString,
// localeBlock) make one field per language from this list, and sanity.config.ts hands it to the
// translation plugin. The language with isDefault is shown first; the others are grouped under
// "Translations".
export const supportedLanguages = [
  { id: 'en', title: 'English', longTitle: 'Engelsk (English)' },
  { id: 'no', title: 'Norwegian', longTitle: 'Norsk (Norwegian)', isDefault: true },
]
