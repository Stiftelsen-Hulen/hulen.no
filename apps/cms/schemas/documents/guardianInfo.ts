import { defineField, defineType } from 'sanity'
export const guardianInfo = defineType({
  type: 'document',
  name: 'guardianInfo',
  title: 'Verge (Guardian)',
  fields: [
    defineField({
      type: 'string',
      name: 'title',
      title: 'title',
      description: 'title of object, for storage purposes only',
    }),
    defineField({
      type: 'localeString',
      name: 'header',
      title: 'Tittel (Page header)',
      description: 'The big bold letters at the top',
    }),
    defineField({
      type: 'localeBlock',
      name: 'intro',
      title: 'Introtekst (Intro Text)',
      description: 'The text below the big bold letters at the top',
    }),
    defineField({
      type: 'localeString',
      name: 'subHeading',
      title: 'Undertittel (Subheader)',
      description: 'The subheading beside the image',
    }),
    defineField({
      type: 'localeBlock',
      name: 'description',
      title: 'Beskrivelse (Description)',
      description: 'The text below the subheading and beside the image',
    }),
    defineField({
      type: 'imageWithLocaleAlt',
      name: 'guardianImage',
      title: 'Bilde (Image)',
      description: 'The image beside the text',
    }),
  ],
})
