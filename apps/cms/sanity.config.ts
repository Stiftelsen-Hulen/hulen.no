import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { documentInternationalization } from '@sanity/document-internationalization'
import { schemaTypes } from './schemas'
import { supportedLanguages } from './schemas/languages'
import { LocalStudioBanner } from './components/LocalStudioBanner'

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
    types: schemaTypes,
  },
})
