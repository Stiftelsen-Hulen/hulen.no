import { defineField, defineType } from 'sanity'

export const positionEl = defineType({
  title: 'Stilling (Position)',
  name: 'positionEl',
  type: 'object',
  fields: [
    defineField({
      title: 'Tittel (Title)',
      type: 'localeString',
      name: 'title',
      description:
        'The title of the position. Note that this will also be used to render navigation buttons and must be unique',
      validation: (rule) => rule.required(),
    }),
    defineField({
      title: 'Katgori (Category)',
      name: 'category',
      type: 'string',
      description: 'Which category to put the position in, either night shift or normal shift',
      options: {
        list: [
          { title: 'Night Shift', value: 'night_shift' },
          { title: 'Outside regular hours', value: 'outside_regular' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'localeString',
      description: 'Oneliner description of a position',
      name: 'onelinerDescription',
      title: 'Kort beskrivelse (Short description)',
      validation: (rule) => rule.optional(),
    }),
    defineField({
      type: 'localeBlock',
      description: 'Description of a position. Feel free to pour your heart out',
      name: 'description',
      title: 'Beskrivelse (Description)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'imageWithLocaleAlt',
      name: 'descImage',
      title: 'Stillingsbilde (Decorative Image)',
      description:
        'While you can put an image into the above description, it is easier controlled to put it here',
    }),
  ],
  preview: {
    select: {
      title: 'title.en',
    },
  },
})
