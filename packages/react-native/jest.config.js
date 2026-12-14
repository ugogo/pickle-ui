import expoPreset from 'jest-expo/jest-preset.js';

const [modules, ...ignorePatterns] = expoPreset.transformIgnorePatterns;

/** @type {import('jest').Config} */
export default {
  // The tokens' source, as the `@pickle-ui/source` condition gives the other tools: the
  // preset's environment fixes Jest's conditions, and tests run before any build.
  moduleNameMapper: { '^@pickle-ui/tokens/theme$': '<rootDir>/../tokens/src/theme.ts' },
  preset: 'jest-expo',
  setupFiles: ['./jest.setup.js'],
  // Uniwind ships TypeScript sources, so Babel compiles it like React Native.
  transformIgnorePatterns: [modules.replace('(.pnpm|', '(.pnpm|uniwind|'), ...ignorePatterns],
};
