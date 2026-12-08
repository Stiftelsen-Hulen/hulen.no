import { defineArrayMember, defineField, defineType } from 'sanity'

export const joinUsPage = defineType({
  title: 'Bli Frivillig (Join Us)',
  name: 'joinUsPage',
  type: 'document',
  fields: [
    defineField({
      type: 'string',
      name: 'title',
      title: 'title',
      description: 'title of object, for storage purposes onsly',
    }),
    defineField({
      type: 'localeString',
      name: 'pageTitle',
      title: 'Tittel (Page Header)',
      description: 'This is the top header of the page',
      validation: (rule) => rule.required(),
    }),
    defineField({
      description: 'The ingress of the page. The introductory text at the top',
      type: 'localeBlock',
      title: 'Ingress',
      name: 'ingress',
      validation: (rule) => rule.required(),
    }),
    defineField({
      title: 'Navigeringsknapper (Navigation Buttons)',
      name: 'navigationButtons',
      description: 'Clickable navigation button, be careful when touching these',
      type: 'array',
      of: [defineArrayMember({ type: 'joinUsNavButton' })],
    }),
    defineField({
      type: 'joinUsSection',
      name: 'joinSection',
      title: 'Bli Med! (Join! section)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      title: 'Stillings-Forord (Position preface)',
      type: 'positionPreface',
      description: 'Info text before positions are listed',
      name: 'positionPreface',
    }),
    defineField({
      type: 'array',
      title: 'Stillinger (Positions)',
      description: 'Each available position',
      name: 'positions',
      of: [defineArrayMember({ type: 'positionEl' })],
    }),
    defineField({
      type: 'benefitsSection',
      name: 'benefitsSection',
      title: 'Fordeler (Benefits)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'joinEmailForm',
      name: 'joinEmailForm',
      title: 'Epostskjema (Email Form)',
      description: 'Email form to apply for positions at Hulen',
      validation: (rule) => rule.required(),
    }),
  ],
})
