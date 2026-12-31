import expoPreset from 'jest-expo/jest-preset.js';

const [modules, ...ignorePatterns] = expoPreset.transformIgnorePatterns;

/** @type {import('jest').Config} */
export default {
  // Core's source, as the `@pickle-ui/source` condition gives the other tools: the
  // preset's environment fixes Jest's conditions, and tests run before any build.
  moduleNameMapper: {
    '^@pickle-ui/core/(theme|tv)$': '<rootDir>/../core/src/$1.ts',
    '^@pickle-ui/core/styles/(.*)$': '<rootDir>/../core/src/styles/$1.ts',
  },
  preset: 'jest-expo',
  setupFiles: ['./jest.setup.js'],
  // Uniwind ships TypeScript sources, @rn-primitives JSX and TypeScript's API ES modules, so Babel
  // compiles them like React Native.
  transformIgnorePatterns: [
    modules.replace('(.pnpm|', '(.pnpm|uniwind|@rn-primitives|typescript|'),
    ...ignorePatterns,
  ],
};
