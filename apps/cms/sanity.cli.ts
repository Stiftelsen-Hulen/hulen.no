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

  // TypeScript types for the web app, made from the schemas in schemas/ (Sanity TypeGen). Two steps:
  //
  // 1. Schema extraction writes all schemas into one data file, schema.json in this folder (not
  //    committed: it is recreated in seconds). `sanity dev` rewrites it after every schema change;
  //    `sanity build` and `studio:deploy` write it once, at the end.
  schemaExtraction: { enabled: true },

  // 2. TypeGen turns schema.json into TypeScript types, in the file below. `sanity dev` regenerates
  //    it after every schema change; build and deploy do not. The file is committed, so commit it
  //    together with the schema change that changed it. Without `sanity dev` running, regenerate it
  //    with `pnpm --filter hulen_cms typegen`. Never edit it by hand: the next run overwrites it.
  //
  //    TypeGen also reads the web app's GROQ queries (`path`, the queries wrapped in defineQuery())
  //    and writes one result type per query into the same file. `sanity dev` does not notice when
  //    a query in apps/web changes, so after changing a query, always run
  //    `pnpm --filter hulen_cms typegen`.
  typegen: {
    enabled: true,
    path: '../web/src/**/*.{ts,tsx}',
    generates: '../web/src/util/sanity/sanity.types.ts',
  },
})
