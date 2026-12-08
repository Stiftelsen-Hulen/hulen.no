import { defineCliConfig } from 'sanity/cli'

// Settings for the Sanity command line: `sanity dev`, `sanity deploy`, `sanity datasets ...` and
// every other `sanity` command run from this folder.
//
// The project ID and the dataset come from apps/cms/.env, exactly as in sanity.config.ts. So every
// command needs .env, `sanity login` included: create it first (see the README).
const projectId = process.env.SANITY_STUDIO_PROJECT_ID
if (!projectId) {
  throw new Error(
    'Missing SANITY_STUDIO_PROJECT_ID. Copy apps/cms/.env.example to apps/cms/.env and paste the project ID from sanity.io/manage.',
  )
}

// Same default as sanity.config.ts: commands work on "development" unless .env says otherwise.
const dataset = process.env.SANITY_STUDIO_DATASET ?? 'development'

export default defineCliConfig({
  deployment: {
    appId: '92856a1b81ffa60fcce7c3f7',
  },
  api: {
    projectId,
    dataset,
  },
})
