// ESLint settings for the Sanity Studio (apps/cms).
//
// What ESLint does: it reads the code and reports likely mistakes before they reach the studio,
// for example a promise nobody waits for, an unused import, or a value that may be undefined.
// It's automatic code quality improvement based on defined rules. Rules are highly opinionated, so
// they naturally differ between projects, but a lot of common-sense ones are included here.
//
// How to run it, from the repo root:
//   pnpm --filter hulen_cms lint       report problems (fails on any warning, so "passes" means clean)
//   pnpm --filter hulen_cms lint:fix   fix everything that can be fixed automatically.
// Automatically means it will fix/adjust things that have "zero" ambiguity. If there is more than
// that, you have to make the call manually, but it will highlight the issue when linting.
//
// This file is the main config file, where we pull in all the rules we want to use. Most of the
// time, we pull in predefined rule groups fitting our project, and override the individual settings
// that don't fit. So this small file turns on almost two hundred rules. Most you will never see
// unless you get real, uh, creative in writing code.

import studio from '@sanity/eslint-config-studio'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig(
  // 1. Sanity's own lint rules for studio code, the same ones `sanity init` gives a new studio.
  //    They catch common JavaScript and React mistakes. They also skip Sanity's build output
  //    (dist/ and .sanity/), so we do not list those folders here.
  studio,

  // 2. Stricter TypeScript rules, for our .ts and .tsx files (.tsx: React components).
  {
    files: ['**/*.{ts,tsx}'],

    // strictTypeChecked: rules that catch bugs, using what TypeScript knows about each value.
    // stylisticTypeChecked: rules that keep the code written one consistent way.
    extends: [tseslint.configs.strictTypeChecked, tseslint.configs.stylisticTypeChecked],

    languageOptions: {
      parserOptions: {
        // Lets the rules ask TypeScript about types, using tsconfig.json in this folder.
        // tsconfigRootDir is that folder: where to look for tsconfig.json (not where TypeScript is
        // installed). import.meta.dirname means "the folder this file is in".
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },

    rules: {
      // Sanity's rules (step 1) already turn these six rules on, under the name "typescript/...".
      // The strict sets turn the same rules on again, as "@typescript-eslint/...". Without these
      // lines every such problem would be reported twice, so Sanity's copies are switched off.
      'typescript/no-empty-function': 'off',
      'typescript/no-empty-object-type': 'off',
      'typescript/no-extra-non-null-assertion': 'off',
      'typescript/no-misused-new': 'off',
      'typescript/no-unused-expressions': 'off',
      'typescript/no-unused-vars': 'off',

      // Unused variables and imports are errors, as in the strict set. The option lets the fix
      // (on save in your editor, or lint:fix) delete unused imports for you.
      '@typescript-eslint/no-unused-vars': ['error', { enableAutofixRemoval: { imports: true } }],

      // An import used only as a type must be written `import type { ... }`. It tells the reader
      // (and the bundler) that nothing from that file is needed when the code runs. Fixed
      // automatically.
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
)
