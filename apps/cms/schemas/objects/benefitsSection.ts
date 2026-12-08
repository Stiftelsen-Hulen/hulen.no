import { defineField, defineType } from 'sanity'

export const benefitsSection = defineType({
  title: 'Fordeler (Benefits)',
  type: 'object',
  name: 'benefitsSection',
  description: 'List out the benefits of Hulen here',
  fields: [
    defineField({
      title: 'Tittel (Header)',
      name: 'header',
      type: 'localeString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      title: 'Ikon (Icon)',
      type: 'image',
      name: 'descImage',
      description: 'The icon to display. Please only upload svg icons here',
    }),
    defineField({
      type: 'localeBlock',
      name: 'content',
      title: 'Innhold (Content)',
      validation: (rule) => rule.required(),
    }),
  ],
})
