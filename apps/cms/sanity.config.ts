import type { Rule } from 'sanity'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { documentInternationalization } from '@sanity/document-internationalization'
import { schemaTypes } from './schemas'
import { LocalStudioBanner } from './components/LocalStudioBanner'

export const supportedLanguages = [
  { id: 'en', title: 'English', longTitle: 'Engelsk (English)' },
  { id: 'no', title: 'Norwegian', longTitle: 'Norsk (Norwegian)', isDefault: true },
]

const localeString = {
  title: 'Localized string',
  name: 'localeString',
  type: 'object',
  // Fieldsets can be used to group object fields.
  // Here we omit a fieldset for the "default language",
  // making it stand out as the main field.
  fieldsets: [
    {
      title: 'Oversettelser (Translations)',
      name: 'translations',
    },
  ],
  // Dynamically define one field per language
  fields: supportedLanguages.map((lang) => ({
    title: lang.longTitle,
    name: lang.id,
    type: 'string',
    fieldset: lang.isDefault ? null : 'translations',
    validation: (rule: Rule) => rule.required(),
  })),
}

const localeBlock = {
  title: 'Localized BlockContent',
  name: 'localeBlock',
  type: 'object',
  // Fieldsets can be used to group object fields.
  // Here we omit a fieldset for the "default language",
  // making it stand out as the main field.
  fieldsets: [
    {
      title: 'Oversettelser (Translations)',
      name: 'translations',
    },
  ],
  // Dynamically define one field per language
  fields: supportedLanguages.map((lang) => ({
    title: lang.longTitle,
    name: lang.id,
    type: 'array',
    of: [{ type: 'block' }, { type: 'localeImage' }],
    fieldset: lang.isDefault ? null : 'translations',
    validation: (rule: Rule) => rule.required(),
  })),
}

const localeImage = {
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

const imageWithLocaleAlt = {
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

// Which Sanity project and dataset this studio works on. Both come from apps/cms/.env, which you
// create by copying .env.example. Sanity reads .env itself and hands every SANITY_STUDIO_* value to
// this code as process.env.SANITY_STUDIO_*. sanity.cli.ts reads the same two values the same way.
const projectId = process.env.SANITY_STUDIO_PROJECT_ID
if (!projectId) {
  throw new Error(
    'Missing SANITY_STUDIO_PROJECT_ID. Copy apps/cms/.env.example to apps/cms/.env and paste the project ID from sanity.io/manage.',
  )
}

// The dataset is "development" unless .env says otherwise. development is the shared test copy of
// production, so a studio running on your machine never edits the live site by accident. The
// deployed studio uses "production": scripts/deploy.ts (`studio:deploy`) sets the variable itself.
const dataset = process.env.SANITY_STUDIO_DATASET ?? 'development'

export default defineConfig({
  name: 'default',
  // The name in the browser tab. It names the dataset too, unless that is production (as in the
  // deployed studio), so you can tell your tabs apart.
  title: dataset === 'production' ? 'hulen_sanity_studio' : `hulen_sanity_studio (${dataset})`,

  projectId,
  dataset,
  studio: {
    components: {
      navbar: LocalStudioBanner,
    },
  },

  plugins: [
    structureTool(),
    visionTool(),
    documentInternationalization({
      supportedLanguages: supportedLanguages.map(({ id, title }) => ({ id, title })),
      schemaTypes: ['availabilityPage'],
    }),
  ],

  schema: {
    types: [localeString, localeBlock, localeImage, imageWithLocaleAlt, ...schemaTypes],
  },
})
