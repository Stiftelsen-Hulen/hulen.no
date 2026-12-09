import { createClient } from '@sanity/client'

// The Sanity settings come from apps/web/.env. Next.js copies NEXT_PUBLIC_ variables into the code
// when it builds, so they must be read by their full name, as here (not as process.env[name]).
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET

if (!projectId) {
  throw new Error(
    'Missing NEXT_PUBLIC_SANITY_PROJECT_ID. Copy apps/web/.env.example to apps/web/.env and paste the project ID from sanity.io/manage.',
  )
}

// No default dataset, on purpose: hulen.no reads "production", your computer reads "development".
// Guessing could put test content on the live site, so a missing value stops the app instead.
if (!dataset) {
  throw new Error(
    'Missing NEXT_PUBLIC_SANITY_DATASET. Set it in apps/web/.env: "development" on your computer, "production" only for hulen.no.',
  )
}

/**
 * The client that fetches content from Sanity. It reads without logging in.
 */
export const sanityClient = createClient({
  projectId,
  dataset,
  // Answers come from Sanity's CDN: fast, cached copies. An edit can take a moment to show up.
  useCdn: true,
  // Which version of Sanity's query rules to use, given as a date. Sanity keeps old versions
  // working, so the queries behave the same until this date changes. It is the day the queries were
  // last checked against real data: change it only together with checking every query again.
  apiVersion: '2026-12-09',
  // Only published documents, never drafts.
  perspective: 'published',
})
