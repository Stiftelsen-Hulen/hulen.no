import { defineField, defineType } from 'sanity'

export const joinUsSection = defineType({
  title: 'Bli Med (Join! section)',
  type: 'object',
  name: 'joinUsSection',
  fields: [
    defineField({
      title: 'Tittel (Header)',
      name: 'header',
      type: 'localeString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'image',
      name: 'icon',
      title: 'Ikon (Icon)',
      description: 'The icon to display. Please only upload svg icons here',
    }),
    defineField({
      type: 'localeBlock',
      name: 'content',
      title: 'Innhold (Content)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'localeString',
      name: 'emailPreface',
      title: 'Epost-Forord (Preface Email)',
      description: 'Preface before email. Excluded from locale text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      title: 'Konaktaddresse (Contact Address)',
      name: 'email',
      type: 'string',
      description: 'Contact adress. Only put in the mail here',
      validation: (rule) => rule.required(),
    }),
  ],
})
