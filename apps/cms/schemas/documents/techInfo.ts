import { defineArrayMember, defineField, defineType } from 'sanity'
export const techInfo = defineType({
  title: 'Tech Info',
  description: 'Put all ya bits, bobs and thingamajiggs that bands need to know exist here',
  name: 'techInfo',
  type: 'document',
  fields: [
    defineField({
      type: 'localeString',
      name: 'header',
      title: 'Tittel (Page header)',
      description: 'The big bold letters at the top',
    }),
    defineField({
      type: 'string',
      name: 'email',
      title: 'Kontaktepost (Concact email)',
      description: 'The EXACT mail you want to be spammed to',
    }),
    defineField({
      type: 'localeString',
      name: 'emailDescription',
      title: 'Epost-Forord (Email Preface)',
      description:
        'The text after the nice bold letters and before the email. The email will be below.',
    }),
    defineField({
      type: 'array',
      title: 'Kategoried (Categories)',
      name: 'categories',
      of: [defineArrayMember({ type: 'techCategory' })],
      options: {
        // Clicking an item opens it in a dialog. 'auto' lets the dialog use the full window width;
        // a number from 1 to 5 would cap it at 640 to 1920 px (Sanity's default is 1).
        modal: { type: 'dialog', width: 'auto' },
      },
    }),
  ],
})
