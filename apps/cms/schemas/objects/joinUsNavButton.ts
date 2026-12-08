import { defineField, defineType } from 'sanity'
export const joinUsNavButton = defineType({
  title: 'Navigeringsknapp (Navigation button)',
  name: 'joinUsNavButton',
  type: 'object',
  fields: [
    defineField({
      type: 'localeString',
      name: 'label',
      description: 'The label of the button',
      title: 'Button Label',
    }),
    defineField({
      title: 'Seksjons-Url (Section Url)',
      type: 'string',
      name: 'section',
      description:
        'This need to EXACT match some section in the code and should not be changed without a developer and a bottle of whisky.',
    }),
  ],
})
