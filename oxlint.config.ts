import perfectionist from 'eslint-plugin-perfectionist';
import storybook from 'eslint-plugin-storybook';
import { defineConfig } from 'oxlint';

// eslint-plugin-react-hooks' `recommended-latest`: native in oxlint's `react` plugin, but `rules-of-hooks`.
const REACT_HOOKS = {
  'react-hooks-js/rules-of-hooks': 'error',
  'react/error-boundaries': 'error',
  'react/exhaustive-deps': 'error',
  'react/globals': 'error',
  'react/immutability': 'error',
  'react/incompatible-library': 'error',
  'react/preserve-manual-memoization': 'error',
  'react/purity': 'error',
  'react/refs': 'error',
  'react/set-state-in-effect': 'error',
  'react/set-state-in-render': 'error',
  'react/static-components': 'error',
  'react/unsupported-syntax': 'error',
  'react/use-memo': 'error',
  'react/void-use-memo': 'error',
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

// Type-aware: `recommended-type-checked` rules that catch bugs, and one cleanup.
const TYPE_CHECKED = {
  'typescript/await-thenable': 'error',
  'typescript/no-array-delete': 'error',
  'typescript/no-for-in-array': 'error',
  'typescript/no-implied-eval': 'error',
  'typescript/no-unnecessary-type-assertion': 'error',
  'typescript/prefer-promise-reject-errors': 'error',
} as const;

// Class-name mistakes and string length: oxfmt already sorts classes (`sortTailwindcss`).
const TAILWIND = {
  // No fix: a longer string is split by hand, one string per variant (AGENTS.md, Styling).
  'tailwindcss/consistent-variant-order': 'error',
  'tailwindcss/enforce-canonical': 'error',
  'tailwindcss/enforce-consistent-line-wrapping': ['error', { printWidth: 80 }],
  'tailwindcss/enforce-shorthand': 'error',
  'tailwindcss/no-conflicting-classes': 'error',
  'tailwindcss/no-contradicting-variants': 'error',
  'tailwindcss/no-dark-without-light': 'error',
  'tailwindcss/no-deprecated-classes': 'error',
  'tailwindcss/no-duplicate-classes': 'error',
  'tailwindcss/no-dynamic-classes': 'error',
  'tailwindcss/no-unknown-classes': 'error',
} as const;

const STORYBOOK_RULES = Object.fromEntries(
  Object.entries(storybook.configs['flat/recommended'][1].rules ?? {}).filter(([rule]) =>
    rule.startsWith('storybook/'),
  ),
);

export default defineConfig({
  categories: { correctness: 'error' },

  ignorePatterns: [
    '.claude',
    '**/dist',
    '**/storybook-static',
    '**/node_modules',
    '**/uniwind-types.d.ts',
  ],

  jsPlugins: [
    'eslint-plugin-perfectionist',
    'eslint-plugin-storybook',
    'oxlint-tailwindcss',
    // Its `rules-of-hooks` is the one oxlint's `react` plugin lacks.
    { name: 'react-hooks-js', specifier: 'eslint-plugin-react-hooks' },
  ],

  // Type-aware rules run on TypeScript 7 (`oxlint-tsgolint`); a warning fails like an error, and a
  // disable comment that no longer silences anything is reported.
  options: { denyWarnings: true, reportUnusedDisableDirectives: 'error', typeAware: true },

  overrides: [
    {
      env: { browser: true, es2022: true },
      files: ['**/*.{ts,tsx}'],
      rules: {
        'no-unused-vars': [
          'error',
          { argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_', varsIgnorePattern: '^_' },
        ],
        'prefer-const': 'error',
      },
    },

    // Storybook's `flat/recommended`: its `storybook/*` rules, and hooks allowed in `render`.
    {
      files: ['**/*.stories.{ts,tsx}'],
      rules: {
        ...STORYBOOK_RULES,
        'react-hooks-js/rules-of-hooks': 'off',
      },
    },
    // Tests and stories pass placeholder classes (`custom-class`) to check `className`.
    {
      files: ['**/*.{stories,test}.{ts,tsx}'],
      rules: { 'tailwindcss/no-unknown-classes': 'off' },
    },
    // React Native's tests run on Jest, the others on Vitest.
    { files: ['packages/react-native/**'], plugins: ['jest'] },
    {
      excludeFiles: ['packages/react-native/**'],
      files: ['**/*.test.{ts,tsx}'],
      plugins: ['vitest'],
      rules: {
        // Vitest's `expect(value, message)`, sometimes behind a condition.
        'vitest/no-conditional-expect': 'off',
        'vitest/require-mock-type-parameters': 'off',
        'vitest/valid-expect': ['error', { maxArgs: 2 }],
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
                regex: '^@/|/components/(_internal|styles)/',
              },
            ],
          },
        ],
      },
    },

    {
      env: { node: true },
      files: ['**/*.{cjs,mjs}', '**/*.config.{js,ts,cts,mts}', '**/.storybook/**'],
    },

    // Metro only loads a CommonJS config.
    {
      env: { commonjs: true, node: true },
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
    // The automatic JSX runtime imports React itself.
    'react/react-in-jsx-scope': 'off',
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
      ],
    },
  },
});
