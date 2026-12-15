import type { Decorator, Preview } from '@storybook/react-vite';

import { createElement, Fragment, useEffect } from 'react';
import '@fontsource-variable/geist/wght.css';
import '@fontsource/jetbrains-mono/latin-400.css';

import './storybook.css';
import { DocsPage } from './DocsPage';

const STORY_MAX_WIDTH = 672;

function ThemeSync({ theme }: { theme: string }) {
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return null;
}

const withTheme: Decorator = (Story, context) =>
  createElement(
    Fragment,
    null,
    createElement(ThemeSync, { theme: context.globals.theme as string }),
    createElement(Story),
  );

// Usage stories stay at a reading width. `Review` is fullscreen and sets its own.
const withMaxWidth: Decorator = (Story, context) =>
  context.parameters.layout === 'fullscreen'
    ? createElement(Story)
    : createElement('div', { style: { maxWidth: STORY_MAX_WIDTH } }, createElement(Story));

const preview: Preview = {
  decorators: [withMaxWidth, withTheme],
  globalTypes: {
    theme: {
      description: 'Color scheme',
      toolbar: {
        dynamicTitle: true,
        items: [
          { icon: 'sun', title: 'Light', value: 'light' },
          { icon: 'moon', title: 'Dark', value: 'dark' },
        ],
        title: 'Theme',
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: { page: DocsPage },
  },
  // A docs page per component, generated from its comments, examples and types.
  tags: ['autodocs'],
};

export default preview;
