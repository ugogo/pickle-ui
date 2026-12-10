import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  addons: ['@storybook/addon-links', '@storybook/addon-docs', 'storybook-addon-pseudo-states'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  // Lists `Form`'s Examples first in its folder; everything else keeps file order.
  storySorts: [{ order: ['components', ['*', 'Form', ['Examples']]] }],
};

export default config;
