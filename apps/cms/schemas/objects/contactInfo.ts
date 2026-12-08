import { defineField, defineType } from 'sanity'
export const contactInfo = defineType({
  type: 'object',
  title: 'Kontaktinformasjon (Contact info)',
  name: 'contactInfo',
  fields: [
    defineField({
      title: 'Tittel (Title)',
      name: 'title',
      type: 'localeString',
    }),
    defineField({
      title: 'Navn (Name)',
      name: 'name',
      type: 'string',
    }),
    defineField({
      type: 'string',
      name: 'email',
      title: 'Epost (email)',
    }),
    defineField({
      title: 'Telefon (Phone)',
      name: 'phone',
      type: 'string',
    }),
  ],
})
