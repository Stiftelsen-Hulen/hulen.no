import { defineField, defineType } from 'sanity'

export const joinEmailForm = defineType({
  type: 'object',
  title: 'Bli Med Epostskjema (Join Us email form)',
  name: 'joinEmailForm',
  fields: [
    defineField({
      type: 'localeString',
      name: 'emailFormTitle',
      title: 'Skjematittel (Form Title)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'localeString',
      name: 'emailFormLabel',
      title: 'Epostetikett (Email Label)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'localeString',
      name: 'nameFormLabel',
      title: 'Navnetikett (Name Label)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'localeString',
      name: 'ageFormLabel',
      title: 'Aldersetikett (Age Label)',
      validation: (rule) => rule.required(),
    }),
    // The label above the phone number field. hulen.no has shown it since 2025, but the field was
    // missing here, so editors could not see or change it. Both join pages already hold the text,
    // so it shows up filled in; nothing had to be migrated.
    defineField({
      type: 'localeString',
      name: 'phoneFormLabel',
      title: 'Telefonetikett (Phone Label)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'localeString',
      name: 'jobFormLabel',
      title: 'Stillingsetikett (Position Label)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'localeString',
      name: 'relevantInfoFormLabel',
      title: 'Relevant-info-etikett (Relevant Info Label)',
      validation: (rule) => rule.required(),
    }),
  ],
})
