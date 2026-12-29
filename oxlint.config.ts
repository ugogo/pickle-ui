import perfectionist from 'eslint-plugin-perfectionist';
import storybook from 'eslint-plugin-storybook';
import { defineConfig } from 'oxlint';

// eslint-plugin-react-hooks' `recommended-latest` rules outside oxlint's correctness.
const REACT_HOOKS = {
  'react/rules-of-hooks': 'error',
  'react/unsupported-syntax': 'error',
} as const;

// The rules of `@eslint/js` and typescript-eslint's `recommended` outside oxlint's correctness.
const RECOMMENDED = {
  'no-array-constructor': 'error',
  'no-case-declarations': 'error',
  'no-empty': 'error',
  'no-fallthrough': 'error',
  'no-prototype-builtins': 'error',
  'no-regex-spaces': 'error',
  'no-var': 'error',
  'prefer-rest-params': 'error',
  'prefer-spread': 'error',
  'preserve-caught-error': 'error',
  'typescript/ban-ts-comment': 'error',
  'typescript/no-empty-object-type': 'error',
  'typescript/no-explicit-any': 'error',
  'typescript/no-namespace': 'error',
  'typescript/no-require-imports': 'error',
  'typescript/no-unnecessary-type-constraint': 'error',
  'typescript/no-unsafe-function-type': 'error',
} as const;

// Type-aware `recommended-type-checked` rules outside oxlint's correctness.
const TYPE_CHECKED = {
  'typescript/no-unnecessary-type-assertion': 'error',
  'typescript/prefer-promise-reject-errors': 'error',
} as const;

// Class-name mistakes and string length: oxfmt already sorts classes (`sortTailwindcss`).
const TAILWIND = {
  'tailwindcss/consistent-variant-order': 'error',
  'tailwindcss/enforce-canonical': 'error',
  // No fix: a longer string is split by hand, one string per variant (AGENTS.md, Styling).
  'tailwindcss/enforce-consistent-line-wrapping': ['error', { printWidth: 80 }],
  'tailwindcss/enforce-shorthand': 'error',
  'tailwindcss/no-conflicting-classes': 'error',
  'tailwindcss/no-contradicting-variants': 'error',
  'tailwindcss/no-dark-without-light': 'error',
  'tailwindcss/no-deprecated-classes': 'error',
  'tailwindcss/no-duplicate-classes': 'error',
  'tailwindcss/no-dynamic-classes': 'error',
  'tailwindcss/no-restricted-classes': [
    'error',
    {
      patterns: [
        // Except `opacity-100`, which undoes the fade in a part that already fades.
        {
          message: 'Use `opacity-disabled`.',
          pattern: String.raw`disabled\]?:opacity-(?!100)(\d|\[)`,
        },
        {
          message: 'Set a `style` when a class loses to a library.',
          pattern: String.raw`(^|:)!|!$`,
        },
        {
          message: 'Use a size of the type scale, such as `text-sm`.',
          pattern: String.raw`(^|:)text-\[[\d.]`,
        },
      ],
    },
  ],
  'tailwindcss/no-unknown-classes': 'error',
} as const;

export default defineConfig({
  categories: { correctness: 'error' },

  ignorePatterns: ['.claude', '**/uniwind-types.d.ts'],

  jsPlugins: ['eslint-plugin-perfectionist', 'eslint-plugin-storybook', 'oxlint-tailwindcss'],

  // Type-aware rules run on TypeScript 7 (`oxlint-tsgolint`); a warning fails like an error, and a
  // disable comment that no longer silences anything is reported.
  options: { denyWarnings: true, reportUnusedDisableDirectives: 'error', typeAware: true },

  overrides: [
    {
      env: { browser: true, es2022: true },
      files: ['**/*.{ts,tsx}'],
      rules: {
        'prefer-const': 'error',
      },
    },

    // Storybook's `flat/recommended`: its `storybook/*` rules, and hooks allowed in `render`.
    {
      files: ['**/*.stories.{ts,tsx}'],
      rules: storybook.configs['flat/recommended'][1].rules,
    },
    // Tests and stories pass placeholder classes (`custom-class`) to check `className`.
    {
      files: ['**/*.{stories,test}.{ts,tsx}'],
      rules: {
        'tailwindcss/no-restricted-classes': 'off',
        'tailwindcss/no-unknown-classes': 'off',
      },
    },
    // React Native's tests run on Jest, the others on Vitest.
    { files: ['packages/react-native/**'], plugins: ['jest'] },
    {
      excludeFiles: ['packages/react-native/**'],
      files: ['**/*.test.{ts,tsx}'],
      plugins: ['vitest'],
      rules: {
        'vitest/require-mock-type-parameters': 'off',
      },
    },

    // Imports inside @pickle-ui/react's src stay relative: the examples read src through the
    // `@pickle-ui/source` condition, where `@/` doesn't resolve.
    {
      files: ['packages/react/src/**/*.{ts,tsx}'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                message: 'Use a relative import: `@/` does not resolve for consumers reading src.',
                regex: '^@/',
              },
            ],
          },
        ],
      },
    },
    // The public files export components, never what those are built from.
    {
      files: ['packages/{react,react-native}/src/{index,entries/*}.ts'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                message: 'Not public API: import a component, not its internals or styles.',
                regex: '^@/|/components/(helpers|styles)/',
              },
            ],
          },
        ],
      },
    },

    // Metro only loads a CommonJS config.
    {
      files: ['examples/mobile/metro.config.js'],
      rules: { 'typescript/no-require-imports': 'off' },
    },
  ],

  plugins: ['typescript', 'unicorn', 'oxc', 'import', 'react'],

  rules: {
    ...perfectionist.configs['recommended-natural'].rules,
    ...RECOMMENDED,
    ...REACT_HOOKS,
    ...TAILWIND,
    ...TYPE_CHECKED,
    // Reports destructured functions that never read `this`.
    'typescript/unbound-method': 'off',
  },

  // Each folder's classes are checked against the stylesheet that compiles them; first match wins.
  settings: {
    tailwindcss: {
      entryPoint: [
        { files: 'examples/mobile/**', use: 'examples/mobile/src/global.css' },
        { files: 'examples/web/**', use: 'examples/web/src/app.css' },
        { files: 'packages/react-native/**', use: 'packages/react-native/src/styles.css' },
        { files: 'packages/react/**', use: 'packages/react/.storybook/storybook.css' },
        { files: 'packages/core/**', use: 'packages/react/.storybook/storybook.css' },
      ],
    },
  },
});
