import { defineField, defineType } from 'sanity'
import { validateUniquenessNumber } from '../validation'

export const footerElements = defineType({
  title: 'Footer Elements',
  name: 'footerElements',
  type: 'document',
  description: 'Every footer element created will be added to the list and inserted into place',
  fields: [
    defineField({
      type: 'string',
      title: 'Tittel (Title)',
      name: 'title',
    }),
    defineField({
      type: 'number',
      title: 'Sorteringsrekkefølge (Sort Order)',
      name: 'sortOrder',
      description:
        'Sort order defines, in increasing order the placement of each element from the left',
      validation: (rule) => rule.required().custom(validateUniquenessNumber),
    }),
    defineField({
      type: 'localeBlock',
      title: 'Bunnelement (Footer element)',
      name: 'footerElement',
      validation: (rule) => rule.required(),
    }),
  ],
})
