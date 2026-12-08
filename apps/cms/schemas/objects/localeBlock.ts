import { defineArrayMember, defineField, defineType } from 'sanity'
import { supportedLanguages } from '../languages'

export const localeBlock = defineType({
  title: 'Localized BlockContent',
  name: 'localeBlock',
  type: 'object',

  fieldsets: [
    {
      title: 'Oversettelser (Translations)',
      name: 'translations',
    },
  ],

  fields: supportedLanguages.map((lang) =>
    defineField({
      title: lang.longTitle,
      name: lang.id,
      type: 'array',
      of: [defineArrayMember({ type: 'block' }), defineArrayMember({ type: 'localeImage' })],
      fieldset: lang.isDefault ? undefined : 'translations',
      validation: (rule) => rule.required(),
    }),
  ),
})
