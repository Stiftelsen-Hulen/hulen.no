import { defineArrayMember, defineField, defineType } from 'sanity'
export const techCategory = defineType({
  title: 'Tech Kategori (Tech Category)',
  name: 'techCategory',
  type: 'object',
  fields: [
    defineField({
      type: 'string',
      title: 'Kategori (Category)',
      name: 'category',
      description: 'For grouping equipment, name your category here. ',
    }),
    defineField({
      type: 'array',
      title: 'Oppføringer (Entries)',
      name: 'entries',
      description: 'Insert whatever you need here',
      of: [defineArrayMember({ type: 'string' })],
    }),
  ],
})
