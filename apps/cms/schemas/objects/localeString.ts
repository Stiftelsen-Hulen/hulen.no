import { defineField, defineType } from 'sanity'
import { supportedLanguages } from '../languages'

export const localeString = defineType({
  title: 'Localized string',
  name: 'localeString',
  type: 'object',
  // Fieldsets can be used to group object fields.
  // Here we omit a fieldset for the "default language",
  // making it stand out as the main field.
  fieldsets: [
    {
      title: 'Oversettelser (Translations)',
      name: 'translations',
    },
  ],
  // Dynamically define one field per language
  fields: supportedLanguages.map((lang) =>
    defineField({
      title: lang.longTitle,
      name: lang.id,
      type: 'string',
      fieldset: lang.isDefault ? undefined : 'translations',
      validation: (rule) => rule.required(),
    }),
  ),
})
