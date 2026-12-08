import { defineField, defineType } from 'sanity'

export const joinEmailFormApi = defineType({
  type: 'document',
  title: 'Bli Med Skjema for Api (Join Us Form for Api)',
  name: 'joinEmailFormApi',
  fields: [
    defineField({
      type: 'string',
      name: 'title',
      title: 'title',
      description: 'title of object, for storage purposes only',
    }),
    defineField({
      type: 'object',
      name: 'emailResponseStatus',
      title: 'Email Response Status',
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          type: 'localeString',
          name: 'success',
          title: 'Sent Email Success',
        }),
        defineField({
          type: 'localeString',
          name: 'error',
          title: 'Sent Email Failure',
        }),
      ],
    }),
  ],
})
