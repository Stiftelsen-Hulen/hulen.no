import { defineArrayMember, defineField, defineType } from 'sanity'

export const availabilityPage = defineType({
  title: 'Tilgjengelighet (Availability)',
  name: 'availabilityPage',
  type: 'document',
  description:
    'Availability page content. Translations are document-level: create one document per language (Norwegian and English).',
  fields: [
    defineField({
      name: 'language',
      type: 'string',
      title: 'Språk (Language)',
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Tittel (Title)',
      description: 'Page heading shown on the site',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'content',
      type: 'array',
      title: 'Innhold (Content)',
      description: 'Rich text for this language. Render with Portable Text in Next.js.',
      of: [
        defineArrayMember({ type: 'block' }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'altText',
              type: 'string',
              title: 'Alternativ Tekst (Alt Text)',
              description:
                'Accessibility text describing the image if it is missing or does not render',
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      language: 'language',
    },
    prepare({ title, language }: { title?: string; language?: string }) {
      return {
        title: title ?? 'Tilgjengelighet (Availability)',
        subtitle: language ? language.toUpperCase() : undefined,
      }
    },
  },
})
