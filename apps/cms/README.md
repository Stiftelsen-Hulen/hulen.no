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

4. Copy the example envfile:

```bash
cp .env.example .env
```

5. Edit the credentials in `.env`.
   Edit the `.env` file.

   Replace the placeholders with the appropriate credentials. SANITY_STUDIO_PROJECT_ID is found by logging in to [Sanity.io](https://www.sanity.io), navigate to the **Projects**, select the **Hulen** project and copy the **PROJECT ID**.

6. Run the project

```bash
npm run dev
```

7. Log in to your account to access the Sanity Studio.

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

After making changes to schemas you have to deploy them using the _Sanity Command Line Interface_. You can test changes locally first by running:

```bash
npm run dev
```

**Then when you are satisfied and they work do, this to deploy them.**

1. Install sanity-cli globally:

```bash
npm install --global sanity@latest
```

2. Login into you sanity account:

```bash
sanity login
```

3. Deploy changes with (in project repo):

```bash
sanity deploy
```

or

```bash
npm run deploy
```

### Schemas

In the `schemas/` directory, the content types for the pages are located. Each schema requires `name`, `type`, and `fields`. These schemas define the structure of your content, which will be displayed in the content editor in Sanity Studio. Check out the [Sanity documentation](https://www.sanity.io/docs/document-type), to learn more.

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
