export default {
  title: 'Localized Image',
  name: 'localeImage',
  type: 'object',
  fields: [
    {
      title: 'image',
      name: 'Image',
      type: 'image',
    },
    {
      title: 'Alternativ Tekst (Alt Text)',
      type: 'string',
      name: 'altText',
      description:
        "Accessabillity text describing the image in case the image is missing or doesn't render",
    },
    {
      type: 'string',
      description:
        'Adding a url here will transform the entire image into a clickable link. If linking internally (at hulen.no), you only need to add f.ex "/contactUs". If linking externally, you need the full https://google.com type link',
      name: 'linkUrl',
    },
  ],
}
