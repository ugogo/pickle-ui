import expoPreset from 'jest-expo/jest-preset.js';

const [modules, ...ignorePatterns] = expoPreset.transformIgnorePatterns;

/** @type {import('jest').Config} */
export default {
  preset: 'jest-expo',
  setupFiles: ['./jest.setup.js'],
  // Reads `@pickle-ui/tokens` from `src`, like the typecheck and Storybook, so
  // tests need no build. The other two are the React Native preset's own.
  testEnvironmentOptions: {
    customExportConditions: ['@pickle-ui/source', 'require', 'react-native'],
  },
  // Uniwind ships TypeScript sources, so Babel compiles it like React Native.
  transformIgnorePatterns: [modules.replace('(.pnpm|', '(.pnpm|uniwind|'), ...ignorePatterns],
};
