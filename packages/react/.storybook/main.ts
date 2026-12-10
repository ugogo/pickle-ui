import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  addons: ['@storybook/addon-links', '@storybook/addon-docs', 'storybook-addon-pseudo-states'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  // Alphabetical, with each folder's `examples` first.
  storySorts: [{ method: 'alphabetical', order: ['components', ['*', ['examples']]] }],
};

export default config;
