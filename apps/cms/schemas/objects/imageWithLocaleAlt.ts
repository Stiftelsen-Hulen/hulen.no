export default {
  type: 'image',
  name: 'imageWithLocaleAlt',
  title: 'Bilde (Image)',
  fields: [
    {
      title: 'Alternativ Tekst (Alt Text)',
      name: 'altText',
      type: 'localeString',
      description:
        "Accessabillity text describing the image in case the image is missing or doesn't render",
    },
  ],
}
