// Deploy the studio to hulen.sanity.studio, on the production dataset.
//
// Run from the repo root, on an up-to-date main (a deploy builds the code on your computer):
//   pnpm --filter hulen_cms studio:deploy
// Only the project administrator deploys, after a pull request is merged. (The name is not plain
// `deploy`: `pnpm --filter hulen_cms deploy` runs pnpm's own deploy command, not this script.)
//
// What it does: `sanity login` (your browser opens), `sanity deploy` on production, then
// `sanity logout`, also when the deploy fails. Why a script instead of a plain `sanity deploy`:
// 1. The dataset. A plain `sanity deploy` uses whatever dataset your .env says, development by
//    default, and editors would then work in the test copy. This script sets
//    SANITY_STUDIO_DATASET=production for the deploy, which wins over every .env file. It reaches
//    both the deployed studio and the schema the deploy uploads.
// 2. The login. It carries all your rights, production included, so it should not stay on the
//    computer afterwards. If you stop the script with Ctrl+C, log out by hand:
//    pnpm --filter hulen_cms exec sanity logout
//
// Setting the variable here, in Node, works the same on Windows, macOS and Linux. Written in
// package.json as `SANITY_STUDIO_DATASET=production sanity deploy` it would fail on Windows.

import { spawnSync } from 'node:child_process'

/** Print a Sanity CLI command, run it, and say whether it worked. As in dataset.ts. */
function sanity(args: string, env: Record<string, string> = {}): boolean {
  const shown = Object.entries(env).map(([name, value]) => `${name}=${value} `)
  console.log(`\n> ${shown.join('')}sanity ${args}`)
  // `env` adds variables for this one command, on top of the ones already set.
  const result = spawnSync(`sanity ${args}`, {
    shell: true,
    stdio: 'inherit',
    env: { ...process.env, ...env },
  })
  return result.status === 0
}

const deployed = sanity('login') && sanity('deploy', { SANITY_STUDIO_DATASET: 'production' })
sanity('logout') // always, also after a failed login or deploy
console.log(
  deployed ? '\nDone: the studio is deployed, on production.' : '\nStopped: not deployed.',
)

// A failed run ends with exit code 1, so pnpm (and anything that runs this) sees it failed.
process.exitCode = deployed ? 0 : 1
