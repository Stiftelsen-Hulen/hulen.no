import { defineField, defineType } from 'sanity'

export const positionPreface = defineType({
  title: 'Stillings-Forord (Position preface)',
  type: 'object',
  name: 'positionPreface',
  description: 'Introduction before positions',
  fields: [
    defineField({
      title: 'Tittel (Header)',
      name: 'header',
      type: 'localeString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'localeBlock',
      name: 'content',
      title: 'Innhold (Content)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      title: 'Bilde (Image)',
      type: 'image',
      name: 'descImage',
      description: 'The icon to display. Please only upload svg icons here',
    }),
  ],
})
