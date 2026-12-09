# hulen_sanity

This repo contains the CMS backend for [hulen.no](hulen.no). It is made with (sanity.io)[sanity.io], which delivers and manages content for the frontend application in a separate repository (found [here](https://github.com/Stiftelsen-Hulen/hulen_frontend/)).

Sanity CMS relies on npm, typescript and react. Currently this repo uses:

- Node 22+
- React 19+
- Typescript 5+
- Sanity 5+

## Getting started

It is recommended to use a node version manager to make sure you use either node v20 or v22. E.G NVM [More info here](https://www.freecodecamp.org/news/node-version-manager-nvm-install-guide/)

1. Install Node.js
2. Clone the repository

```bash
git clone https://github.com/Daedalusish/hulen_sanity.git
```

3. Install the dependencies

```bash
npm install
```

4. Create your `.env` file, from the repo root:

```bash
cp apps/cms/.env.example apps/cms/.env
```

5. Fill in `apps/cms/.env`. It has two settings:
   - `SANITY_STUDIO_PROJECT_ID`: which Sanity project the studio works on. Log in to
     [sanity.io/manage](https://www.sanity.io/manage), select the **Hulen** project and copy the
     **Project ID**. Until this is set, the studio and every `sanity` command stop with an error
     that tells you to do this step.
   - `SANITY_STUDIO_DATASET`: leave it commented out. Your studio then uses `development`, the
     shared test copy of the content, never the live website. See
     [Datasets](#datasets-development-and-production).

6. Start the studio, from the repo root, and open http://localhost:3333:

```bash
pnpm --filter hulen_cms dev
```

7. Log in with your Sanity account in the browser. That is the only login you need. (The terminal
   commands that need one, for deploying and copying datasets, log in by themselves. Only the
   project administrator runs those.)

## Datasets: development and production

A dataset is where Sanity keeps the content: every page, text and image. The Hulen project has
exactly two, the most our Sanity plan allows. **Never create another one.**

| Dataset       | What it is                                       | Who reads it                                                                 |
| ------------- | ------------------------------------------------ | ---------------------------------------------------------------------------- |
| `production`  | The real content.                                | hulen.no, and the deployed studio at hulen.sanity.studio, where editors work |
| `development` | A shared test copy of production, to try things. | Studios and websites on your own computer, by default                        |

**Which one am I on?** A studio running on your computer shows a strip at the top: amber for
`development`, red for `production` ("you are editing live content on hulen.no"). Click it for a
short explanation. The browser tab also names the dataset, for example
`hulen_sanity_studio (development)`. The deployed studio has no strip: it always uses
`production`.

**Switching.** Your local studio and every `sanity` command use `development` unless
`apps/cms/.env` says otherwise. To work on production, uncomment `SANITY_STUDIO_DATASET` there, set
it to `production`, and restart `pnpm --filter hulen_cms dev`. Only do this when you mean to change
hulen.no. Your local website has its own setting: `NEXT_PUBLIC_SANITY_DATASET` in `apps/web/.env`.

### How changes move

Schema and code move up, content moves down.

- **Schema and code** (the files in this folder) reach editors through a merged pull request and a
  deploy: see [Deploying changes](#deploying-changes).
- **Content** is copied from `production` into `development`, never the other way. Content reaches
  hulen.no only when an editor publishes it in the deployed studio, or through a reviewed
  migration. There is no command that copies `development` into `production`, on purpose:
  `development` holds half-finished test content from several branches, and copying it up would
  publish that and undo what editors changed on hulen.no.

### Working in development

Current decision (2026-12): everyone shares the same `development`, because the plan allows only
two datasets. On this plan a Sanity role covers both datasets (an Editor can change `production`
too), so these rules are what keeps them apart:

- **Branch work is code.** Anything you type into `development` can disappear at the next copy
  from production. If your branch needs content (a new field filled in, a new document), the pull
  request says how to create it, or a migration creates it. Whoever deploys creates it in
  `production` afterwards.
- **Copies are rare and announced.** The administrator copies production into `development` only
  when someone asks or before a migration is tried out, and announces it in the team chat a few
  days ahead.
- **Nothing is lost for good.** Every copy first saves a snapshot of the old `development`. If you
  lost something, ask the administrator to put it back from that snapshot.

This may change. To check: whether the Sanity plan allows more datasets, or roles limited to one
dataset (sanity.io/manage → the Hulen project).

### Dataset commands (administrator only)

Current decision (2026-12): only the project administrator runs these. Each one logs in with your
Sanity account when it starts (your browser opens) and logs out when it ends. From the repo root:

```bash
pnpm --filter hulen_cms dataset:snapshot                       # save both datasets in apps/cms/snapshots/ (only reads)
pnpm --filter hulen_cms dataset:copy-production-to-development # replace everything in development with production
pnpm --filter hulen_cms dataset:restore-development snapshots/<file>.tar.gz  # undo a copy
```

- A copy or a restore saves snapshots first and asks before it changes anything. Announce it in the
  team chat first.
- Snapshots hold all content, drafts included. `snapshots/` is in `.gitignore`: never commit or
  share them.
- The code is in `scripts/dataset.ts`. It prints every Sanity command before it runs it.

This may change when student maintainers take over copies and deploys. To check: who has the
Administrator role in sanity.io/manage → the Hulen project → Members.

## Editor setup

**Required: ESLint and Prettier must run in your editor, with format on save.** Then every file
you save is formatted the same way, and lint problems show up while you type, not in review. Set
this up once, before your first change.

Your editor reads the rules from this folder: `eslint.config.mjs` (lint), `.prettierrc.json`
(formatting) and `tsconfig.json` (types). You do not copy any rules into your editor.

### VS Code (and forks such as Cursor)

1. Open the repository's root folder (`hulen.no`), not `apps/cms` on its own. The settings in the
   root `.vscode/` folder then apply.
2. Install the two extensions VS Code recommends when you open the folder: ESLint and Prettier.
   (Also listed under "Recommended" in the Extensions view.)
3. That is all: `.vscode/settings.json` turns on formatting and ESLint fixes on save.

### WebStorm and other JetBrains IDEs

1. Settings (`Ctrl+Alt+S`) → Languages & Frameworks → JavaScript → Code Quality Tools → ESLint:
   select **Automatic ESLint configuration** and check **Run eslint --fix on save**.
2. Settings → Languages & Frameworks → JavaScript → Prettier: select **Automatic Prettier
   configuration** and check **Run on save**.

Both use the ESLint and Prettier installed in each app's `node_modules`, and the nearest config
file.

### Zed

In Zed's settings, for TypeScript:

```json
"languages": {
  "TypeScript": {
    "format_on_save": "on",
    "code_actions_on_format": { "source.fixAll.eslint": true }
  }
}
```

Zed's docs describe using Prettier as an external formatter that must be on your `PATH`: see
[Zed: JavaScript](https://zed.dev/docs/languages/javascript). Zed has not been tested in this
repository yet. If you use it, run the check below and improve this section.

### Check that it works

Add an unused import to a schema file and save. The import should disappear, and the file should
stay formatted.

The same checks from the terminal, from the repo root:

```bash
pnpm --filter hulen_cms lint             # lint problems (fails on any warning)
pnpm --filter hulen_cms lint:fix         # fix what can be fixed automatically
pnpm --filter hulen_cms format           # format every file with Prettier
pnpm --filter hulen_cms format:check     # check formatting without changing files
pnpm --filter hulen_cms typecheck        # type errors
pnpm --filter hulen_cms schema:validate  # schema mistakes TypeScript cannot see, such as a misspelled type name
pnpm --filter hulen_cms typegen          # regenerate the web app's Sanity types (see "Generated types")
```

## Tooling decisions

Some choices below are deliberate but temporary. Each says why, what would change it, and how to
check whether that has happened. Update the note when a decision changes.

- **TypeScript 6.0, not 7.** Current decision (2026-12): typescript-eslint, which gives ESLint its
  type information, supports only TypeScript below 6.1. This may change. To check:
  `pnpm view typescript-eslint peerDependencies`. When its `typescript` range includes 7, update
  TypeScript and typescript-eslint together.
- **The CMS uses ESLint 10, the web app ESLint 9.** Current decision (2026-12): the web app's
  Next.js lint config uses eslint-plugin-react, which supports ESLint up to 9. pnpm gives each app
  its own ESLint. This may change. To check: `pnpm view eslint-plugin-react peerDependencies`.
- **One lint, TypeScript and Prettier config per app**, not one shared config at the repo root.
  Current decision (2026-12): the two apps are on different tool versions. This may change when
  both are on the same versions. To check: compare the `devDependencies` in `apps/cms/package.json`
  and `apps/web/package.json`.
- **The CMS Prettier config is a copy of the web app's**, so both apps are formatted the same way.
  Current decision (2026-12): one shared root config can replace both later. Until then, keep them
  identical. To check: `diff apps/cms/.prettierrc.json apps/web/.prettierrc.json` prints nothing.
- **VS Code uses its own built-in TypeScript**, not the version installed in an app. Current
  decision (2026-12): one VS Code window uses one TypeScript version, and the apps use different
  ones (6.0 here, 5.9 in the web app). If the editor and `pnpm --filter hulen_cms typecheck`
  disagree, the command is right. This may change when both apps use the same version. To check:
  Command Palette → "TypeScript: Select TypeScript Version".
- **typescript-eslint is pinned at 8.74.0, one below the newest.** Current decision (2026-12):
  8.75.0 was less than 48 hours old when this was set up (see the next section). This may change:
  update it as described below.

## How to update a tool safely

Every version in `package.json` is exact, and pnpm only installs versions that are at least 48
hours old (see the comments in `pnpm-workspace.yaml`). To update a tool, from the repo root:

1. See what is outdated: `pnpm --filter hulen_cms outdated`.
2. Check that the version you want is at least 48 hours old (`pnpm view <package> time`) and that
   the other tools allow it (`pnpm view <package> peerDependencies`).
3. Install it: `pnpm --filter hulen_cms add -D <package>@<version>` (`-D` for tools in
   `devDependencies`; pnpm writes the exact version).
4. Run the checks from "Check that it works", plus `pnpm --filter hulen_cms build`. Then update the
   note under "Tooling decisions" if a decision changed.

## Information

### Translation objects

This project uses translation object to enable both english and norwegian content field in the CMS. Recommended reading on [localization](https://www.sanity.io/docs/studio/localization), this project uses **translated fields**.  
(See [Special types](#special-types) for more info).

### How to use Sanity Studio

### Managing content

Create a document by selecting a document type, filling in the required fields and publish. Once published, the data is available to be queried using [GROQ queries](https://www.sanity.io/docs/groq-reference).

### Vision Tool

With the [Vision plugin](https://www.sanity.io/docs/content-lake/the-vision-plugin) the GROQ queries can be tested.

### Deploying changes

Changes to the schema and the studio code (the files in this folder) reach editors only when the
studio is deployed. Until then, hulen.sanity.studio runs the old code.

1. Try your change on your own computer first: `pnpm --filter hulen_cms dev` (on `development`).
2. Open a pull request. After it is merged into `main`, the project administrator deploys from an
   up-to-date `main`, from the repo root:

```bash
pnpm --filter hulen_cms studio:deploy
```

It logs in (your browser opens), deploys the studio and its schema on `production`, and logs out,
also when the deploy fails. Deploy only with this command:

- A plain `sanity deploy` uses the dataset in your `.env`, `development` by default, so editors
  would end up working in the test copy.
- `pnpm --filter hulen_cms deploy` (without `studio:`) runs pnpm's own deploy command, not this
  script.

The code is in `scripts/deploy.ts`.

### Schemas

A schema describes one kind of content: its fields, and what the editor in the studio shows for
them. They live in `schemas/`, sorted by kind, and each file is named after the type it defines
(its `name`):

- `schemas/documents/`: things editors see as lists in the studio and create, edit and publish on
  their own (pages, footer, navbar, ...).
- `schemas/objects/`: pieces that only exist inside a document (a position, a form, a translated
  text).
- `schemas/index.ts`: the list of every type. A type missing from it does not exist for the studio.

Each type is written with `defineType`, each field with `defineField`, and each list item with
`defineArrayMember`, all from `sanity`. They change nothing when the studio runs, but they let
TypeScript check the schema: a misspelled option such as `desciption` is an error in your editor
and in `typecheck`, instead of being silently ignored. Use them in every new schema. See
[Sanity: schema types](https://www.sanity.io/docs/studio/schema-types) to learn more.

### Generated types

The web app reads its content from Sanity. To know what that content looks like, it uses
TypeScript types that are made from the schemas, never written by hand:
`apps/web/src/util/sanity/sanity.types.ts`. Sanity TypeGen writes that file in two steps: it writes
all schemas into one data file, `apps/cms/schema.json` (not committed), and turns that into types.

- While `pnpm --filter hulen_cms dev` runs, every schema change regenerates both files within a few
  seconds.
- Without it, run `pnpm --filter hulen_cms typegen` after changing a schema.
- `build` and `studio:deploy` do not regenerate the types.

`sanity.types.ts` is committed: commit it together with the schema change that changed it. Never
edit it by hand; the next run overwrites it. Every field in it is optional (`?`), even fields the
studio requires, because older documents may still lack them. The settings are in `sanity.cli.ts`.

### Odd behaviour

If you publish data changes the studio will react with a _unknown field not found_ error or similar. This usually means that you have not deployed the code changes (refer to section above).

## Special types

The project defines some custom data types.

- localeString

Replaces string with `localeText`. This type makes the entry into an object for each language supported and ensures that we have multi language support where it makes sense.

- localeBlock

A `textBlock` supporting each language.

- localeImage

Object with an image and altText.

- imageWithLocaleAlt

Image with altText for each language.

## Contact

Maintained by:

- Nikolai Hansen Gangstø
- Erik Grunnaleite Ingebrigtsen
- Halvor Brunt

First developed by;

- Johnny Bjånesøy
