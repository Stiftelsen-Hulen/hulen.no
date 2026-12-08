// A strip above the studio's top bar that says which dataset you are editing. It shows only when
// the studio runs on your own computer (`pnpm dev`, or `sanity preview`), so nobody edits hulen.no
// by accident. Click it ("What is this?") for what that means. The deployed studio at
// hulen.sanity.studio does not show it.
//
// Sanity lets you swap parts of the studio for your own React components. sanity.config.ts
// registers this one as the navbar (the bar at the top): it draws the strip, then Sanity's normal
// navbar below it with props.renderDefault(props).
//
// Plain HTML elements with inline styles, and no Sanity UI components: nothing extra to keep up to
// date with Sanity, and fixed colours that read well in both the light and the dark studio theme.

import type { NavbarProps } from 'sanity'
import { useDataset } from 'sanity'

// The README section that explains the two datasets at length.
const README_URL =
  'https://github.com/Stiftelsen-Hulen/hulen.no/blob/main/apps/cms/README.md#datasets-development-and-production'

export function LocalStudioBanner(props: NavbarProps) {
  const dataset = useDataset()

  // The deployed studio runs on hulen.sanity.studio. On your computer the address is localhost.
  const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname)
  if (!isLocal) {
    return props.renderDefault(props)
  }

  const isProduction = dataset === 'production'
  const colours = isProduction
    ? { background: '#b91c1c', text: '#ffffff' } // red: you are editing the live website
    : { background: '#fcd34d', text: '#1f2937' } // amber: a test copy, safe to try things

  return (
    <>
      <details
        style={{
          background: colours.background,
          color: colours.text,
          font: '13px/1.5 system-ui, sans-serif',
          padding: '4px 12px',
        }}
      >
        {/* The <summary> is the line you always see. Clicking it opens the rest of <details>. */}
        <summary
          style={{ cursor: 'pointer' }}
          title={
            isProduction
              ? 'This studio runs on your computer and edits production: what you publish goes live on hulen.no.'
              : `This studio runs on your computer and edits ${dataset}, not hulen.no.`
          }
        >
          {isProduction ? (
            <>
              Local studio · dataset: <strong>PRODUCTION</strong> · you are editing live content on
              hulen.no · What is this?
            </>
          ) : (
            <>
              Local studio · dataset: <strong>{dataset}</strong> · What is this?
            </>
          )}
        </summary>

        <ul style={{ margin: '8px 0', paddingLeft: '20px', maxWidth: '75ch' }}>
          <li>
            <strong>What you are looking at.</strong> This studio runs on your own computer and
            edits the dataset <strong>{dataset}</strong>.{' '}
            {isProduction
              ? 'That is the content hulen.no shows.'
              : 'hulen.no shows production, so nothing you do here appears on hulen.no.'}{' '}
            Your local website (apps/web) shows whichever dataset its own .env names.
          </li>
          <li>
            <strong>What your changes do.</strong> Typing saves a draft that only people in the
            studio see. Publishing makes it visible to every website that reads {dataset}
            {isProduction
              ? ': it goes live on hulen.no within a few minutes.'
              : ', such as other students’ local websites.'}
          </li>
          <li>
            <strong>How content moves between datasets.</strong> Only one way: the project
            administrator now and then replaces everything in development with a copy of production,
            so keep nothing you need only in development. Nothing is ever copied from development to
            production: content reaches hulen.no when an editor publishes it in the deployed studio,
            or through a reviewed migration. Changes to the schema (code) reach editors through a
            merged pull request and a deploy.
          </li>
          <li>
            <strong>How to switch.</strong> Set SANITY_STUDIO_DATASET in apps/cms/.env (development
            or production), then restart pnpm dev.
          </li>
        </ul>
        <p style={{ margin: '0 0 8px' }}>
          More in the README:{' '}
          <a href={README_URL} target='_blank' rel='noreferrer' style={{ color: 'inherit' }}>
            Datasets: development and production
          </a>
        </p>
      </details>
      {props.renderDefault(props)}
    </>
  )
}
