import { defineField, defineType } from 'sanity'
export const translationObject = defineType({
  title: 'Oversettelsesobjekt (Translation Object)',
  name: 'translationObject',
  type: 'document',
  description: 'Text contents with translation used on the website.',
  fields: [
    defineField({
      type: 'string',
      title: 'Identifikator (Identifier)',
      name: 'identifier',
      description:
        'Indentifier to the content. Do not change this unless you know what you are doing.',
    }),
    defineField({
      type: 'localeString',
      title: 'Innhold (Content)',
      name: 'content',
      description: 'The content with translations.',
    }),
  ],
})
