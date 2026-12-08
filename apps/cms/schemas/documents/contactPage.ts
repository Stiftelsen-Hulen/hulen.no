import { defineArrayMember, defineField, defineType } from 'sanity'

//This is the schema for the contact page. There is only this, so we bundle everything into it
export const contactPage = defineType({
  title: 'Kontakt Oss (Contacts)',
  name: 'contactPage',
  type: 'document',
  description: 'Contact page information. Only the newest published version will be available',
  fields: [
    defineField({
      type: 'string',
      title: 'Title',
      name: 'title',
    }),
    defineField({
      type: 'localeBlock',
      title: 'Toppinfo (Header Info)',
      name: 'headerInfoBlock',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'object',
      title: 'Booking Info',
      name: 'booking',
      fields: [
        defineField({
          name: 'title',
          type: 'localeString',
          title: 'Title',
        }),
        defineField({
          type: 'string',
          name: 'email',
          title: 'Epost (Email)',
        }),
      ],
    }),
    defineField({
      type: 'array',
      title: 'Kontaktinfo (Contact Info)',
      name: 'contactList',
      of: [defineArrayMember({ type: 'contactInfo' })],
      options: {
        // Clicking an item opens it in a dialog. 'auto' lets the dialog use the full window width;
        // a number from 1 to 5 would cap it at 640 to 1920 px (Sanity's default is 1).
        modal: { type: 'dialog', width: 'auto' },
      },
    }),
  ],
})
