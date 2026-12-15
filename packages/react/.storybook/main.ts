import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  addons: ['@storybook/addon-links', '@storybook/addon-docs', 'storybook-addon-pseudo-states'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  // The pictures the stories show, so none comes from the network.
  staticDirs: ['./public'],
  stories: ['./*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  // Guides first, then the component groups. Stories keep their file's order.
  storySorts: [
    {
      method: 'alphabetical',
      order: [
        'Getting started',
        'Theming',
        'Recipes',
        'Actions',
        'Forms',
        'Layout',
        'Content',
        'Overlays',
        'Feedback',
      ],
    },
  ],
  // Docgen needs a TypeScript JS API, which 7.0 lacks: drop this on TypeScript 7.1.
  typescript: { docgenSpecifier: '@typescript/typescript6' },
};

export default config;
