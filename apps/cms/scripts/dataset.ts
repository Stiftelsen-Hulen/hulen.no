// Backups of the datasets, and copying production into development.
//
// Run from the repo root:
//   pnpm --filter hulen_cms dataset:snapshot
//       Save a backup (a "snapshot") of both datasets in apps/cms/snapshots/. Only reads.
//   pnpm --filter hulen_cms dataset:copy-production-to-development
//       Replace everything in development with a copy of production.
//   pnpm --filter hulen_cms dataset:restore-development snapshots/<file>.tar.gz
//       Replace everything in development with a snapshot. This is the undo for a copy.
//
// Three rules (more in the README, "Datasets"):
// 1. One direction only. Content is copied from production into development, never the other way.
//    Nothing in this file writes production, and there is no command for it, on purpose:
//    development holds half-finished test content from several branches, and copying it up would
//    publish that and undo what editors changed on hulen.no. Content reaches production only
//    through editors in the deployed studio, or through a reviewed migration.
// 2. Only the project administrator runs these commands, in their own terminal. development is
//    shared by everyone: a copy or a restore replaces everyone's work there, so announce it in the
//    team chat first.
// 3. Every copy and restore saves snapshots first, and this script never deletes a snapshot, so
//    every run can be undone.
//
// How it works: every command starts with `sanity login` (your browser opens) and ends with
// `sanity logout`, also when a step fails or you answer no. A login carries all your rights,
// production included, and Sanity's free plan cannot limit it to development, so it should not
// stay on the computer after the run. If you stop the script with Ctrl+C, the logout does not run:
// log out by hand with `pnpm --filter hulen_cms exec sanity logout`.
// Every step in between is an ordinary Sanity CLI command. The script prints each command, then
// runs it, so the output shows exactly what happened, and you could run any step by hand. It stops
// at the first command that fails and tells you what state things are in.
//
// Node runs this TypeScript file directly (it deletes the types first). That is why it imports
// none of our own files: Node would need ".ts" written in the import paths.

import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { createInterface } from 'node:readline/promises'
import { setTimeout as wait } from 'node:timers/promises'

const DEV = 'development' // the only dataset this script ever writes
const PROD = 'production' // only ever exported (read), never written

// Where snapshots go, relative to apps/cms. The folder is in .gitignore: snapshots hold all content,
// drafts included, and must never be committed.
const SNAPSHOT_FOLDER = 'snapshots'

// The same time is used for every snapshot of one run, so the files of one run sort together.
// Example: 2026-12-08T14-05-00Z. No ":" in it, because Windows does not allow ":" in file names.
const RUN_TIME = new Date().toISOString().slice(0, 19).replaceAll(':', '-') + 'Z'

const USAGE = `Usage, from the repo root:
  pnpm --filter hulen_cms dataset:snapshot
  pnpm --filter hulen_cms dataset:copy-production-to-development
  pnpm --filter hulen_cms dataset:restore-development snapshots/<file>.tar.gz`

const DEVELOPMENT_NOT_READY =
  '\nStopped: development could not be found or created. If Sanity is still deleting it ' +
  '("is being deleted" above), run the same command again later. Nothing else was changed.'

/** Print a Sanity CLI command, run it, and say whether it worked. */
function sanity(args: string): boolean {
  console.log(`\n> sanity ${args}`)
  // `shell: true` lets the operating system find the `sanity` command, which pnpm puts on the PATH
  // while it runs a package.json script. `stdio: 'inherit'` shows Sanity's own output as it comes.
  const result = spawnSync(`sanity ${args}`, { shell: true, stdio: 'inherit' })
  return result.status === 0
}

/** Like sanity(), but returns what the command printed (undefined if it failed) instead of showing it. */
function sanityOutput(args: string): string | undefined {
  console.log(`\n> sanity ${args}`)
  const result = spawnSync(`sanity ${args}`, {
    shell: true,
    stdio: ['inherit', 'pipe', 'inherit'],
    encoding: 'utf8',
  })
  return result.status === 0 ? result.stdout : undefined
}

/** Export one dataset into the snapshot folder, drafts and images included. Returns the file name. */
function snapshot(dataset: string): string | undefined {
  mkdirSync(SNAPSHOT_FOLDER, { recursive: true })
  const file = `${SNAPSHOT_FOLDER}/${RUN_TIME}-${dataset}.tar.gz`
  return sanity(`datasets export ${dataset} ${file}`) ? file : undefined
}

/** Ask a yes/no question in the terminal. Anything but "y" means no. */
async function confirm(question: string): Promise<boolean> {
  const terminal = createInterface({ input: process.stdin, output: process.stdout })
  const answer = await terminal.question(`\n${question} (y/N) `)
  terminal.close()
  return answer.trim().toLowerCase() === 'y'
}

/**
 * Replace everything in development with the content of a snapshot file.
 *
 * Delete every document in development, then import the file. Deleting first gives an exact copy:
 * an import never deletes documents. The dataset itself stays. Deleting and creating the whole
 * dataset was tried first (2026-12-08), but Sanity deletes a dataset in the background and keeps
 * its name busy meanwhile, so development could not be created again right away.
 */
function replaceDevelopmentWith(file: string, undoFile: string): boolean {
  // Ask for the ID of every document, drafts included. API version 2021-06-07 returns drafts;
  // newer versions return only published documents. IDs starting with "_." are Sanity's own system
  // documents (an import leaves those alone too). JSON.stringify puts the query in double quotes and
  // escapes the quotes inside it, so the shell hands it to Sanity unchanged.
  const query = '*[!(_id in path("_.**"))]._id'
  const output = sanityOutput(
    `documents query ${JSON.stringify(query)} --dataset ${DEV} --api-version v2021-06-07`,
  )
  if (output === undefined) {
    console.error(
      `\nStopped: the documents in development could not be listed, so it was not changed.`,
    )
    return false
  }
  // JSON.parse cannot know what the text holds; `as` tells TypeScript it is a list of IDs.
  const ids = JSON.parse(output) as string[]

  // One command deletes them all in one go: Sanity deletes every one of them, or none.
  if (ids.length > 0 && !sanity(`documents delete ${ids.join(' ')} --dataset ${DEV}`)) {
    console.error(
      `\nStopped: the documents in development could not be deleted, so it was not changed.`,
    )
    return false
  }
  if (!sanity(`datasets import ${file} --dataset ${DEV} --replace`)) {
    console.error(
      `\nStopped: development was emptied, but the import failed. To try again, from the repo root:\n` +
        `  pnpm --filter hulen_cms dataset:restore-development ${file}\n` +
        `The old content of development is in ${undoFile}.`,
    )
    return false
  }
  console.log(
    `\nDone: development now holds the content of ${file}.\n` +
      `To undo, from the repo root: pnpm --filter hulen_cms dataset:restore-development ${undoFile}`,
  )
  return true
}

/**
 * Create development if it is missing. Normally it exists and this does nothing.
 *
 * It can be missing if someone deleted it. Sanity then deletes it in the background and keeps the
 * name busy until it is done, so a create fails with "is being deleted" for a while. That is why
 * the create is tried again every 30 seconds, for up to 10 minutes. development is only created
 * when it is missing, so there are never more than the plan's two datasets.
 */
async function createDevelopmentIfMissing(): Promise<boolean> {
  const list = sanityOutput('datasets list') // prints one dataset name per line
  if (list === undefined) {
    return false
  }
  if (list.split('\n').some((line) => line.trim() === DEV)) {
    return true
  }
  console.log('\ndevelopment does not exist, so it is created first (empty).')
  const attempts = 20
  for (let attempt = 1; attempt <= attempts; attempt++) {
    if (sanity(`datasets create ${DEV} --visibility public`)) {
      return true
    }
    if (attempt < attempts) {
      console.log(`Trying again in 30 seconds (attempt ${String(attempt)} of ${String(attempts)}).`)
      await wait(30_000)
    }
  }
  return false
}

/** Back up both datasets. Changes nothing. */
function snapshotBoth(): boolean {
  const ok = snapshot(PROD) !== undefined && snapshot(DEV) !== undefined
  console.log(ok ? `\nDone: both snapshots are in apps/cms/${SNAPSHOT_FOLDER}/.` : '\nStopped.')
  return ok
}

/** Back up both datasets, ask, then replace development with the production snapshot. */
async function copyProductionToDevelopment(): Promise<boolean> {
  if (!(await createDevelopmentIfMissing())) {
    console.error(DEVELOPMENT_NOT_READY)
    return false
  }
  const devBackup = snapshot(DEV)
  if (!devBackup) {
    console.error('\nStopped: the snapshot of development failed, so nothing was changed.')
    return false
  }
  const prodCopy = snapshot(PROD)
  if (!prodCopy) {
    console.error('\nStopped: the snapshot of production failed, so nothing was changed.')
    return false
  }
  const ok = await confirm(
    'development is shared: have you told everyone who uses it? ' +
      'This replaces everything in it with a copy of production. Continue?',
  )
  if (!ok) {
    console.log('Cancelled. Nothing was changed (the two snapshots were kept).')
    return false
  }
  return replaceDevelopmentWith(prodCopy, devBackup)
}

/** Back up development, ask, then replace it with the given snapshot. */
async function restoreDevelopment(file: string): Promise<boolean> {
  if (!(await createDevelopmentIfMissing())) {
    console.error(DEVELOPMENT_NOT_READY)
    return false
  }
  const devBackup = snapshot(DEV)
  if (!devBackup) {
    console.error('\nStopped: the snapshot of development failed, so nothing was changed.')
    return false
  }
  const ok = await confirm(
    'development is shared: have you told everyone who uses it? ' +
      `This replaces everything in it with ${file}. Continue?`,
  )
  if (!ok) {
    console.log('Cancelled. Nothing was changed (the snapshot of development was kept).')
    return false
  }
  return replaceDevelopmentWith(file, devBackup)
}

async function main(): Promise<boolean> {
  const [command, file] = process.argv.slice(2)

  // Pick the work first, so a typo stops here, before the browser opens for a login.
  let work: () => boolean | Promise<boolean>
  switch (command) {
    case 'snapshot':
      work = snapshotBoth
      break
    case 'copy-production-to-development':
      work = copyProductionToDevelopment
      break
    case 'restore-development':
      if (!file || !existsSync(file)) {
        console.error(`Snapshot file not found: ${file ?? '(none given)'}\n\n${USAGE}`)
        return false
      }
      work = () => restoreDevelopment(file)
      break
    default:
      console.error(USAGE)
      return false
  }

  if (!sanity('login')) {
    console.error('\nStopped: the login did not work, so nothing was changed.')
    return false
  }
  try {
    return await work()
  } finally {
    // `finally` runs whether the work succeeded, failed or was cancelled.
    sanity('logout')
  }
}

// A failed run ends with exit code 1, so pnpm (and anything that runs this) sees it failed.
process.exitCode = (await main()) ? 0 : 1
