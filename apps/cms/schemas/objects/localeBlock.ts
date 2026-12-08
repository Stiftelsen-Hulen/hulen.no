import type { Rule } from 'sanity'
import { supportedLanguages } from '../languages'

export default {
  title: 'Localized BlockContent',
  name: 'localeBlock',
  type: 'object',

  fieldsets: [
    {
      title: 'Oversettelser (Translations)',
      name: 'translations',
    },
  ],

  fields: supportedLanguages.map((lang) => ({
    title: lang.longTitle,
    name: lang.id,
    type: 'array',
    of: [{ type: 'block' }, { type: 'localeImage' }],
    fieldset: lang.isDefault ? null : 'translations',
    validation: (rule: Rule) => rule.required(),
  })),
}
