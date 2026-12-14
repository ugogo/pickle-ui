import type { Decorator, Preview } from '@storybook/react-native-web-vite';

import { useEffect } from 'react';
import { View } from 'react-native';
import { Uniwind } from 'uniwind';

import './storybook.css';

const STORY_MAX_WIDTH = 672;

function ThemeSync({ theme }: { theme: 'dark' | 'light' }) {
  useEffect(() => {
    Uniwind.setTheme(theme);
  }, [theme]);

  return null;
}

const withTheme: Decorator = (Story, context) => (
  <>
    <ThemeSync theme={context.globals.theme as 'dark' | 'light'} />
    <Story />
  </>
);

// Usage stories stay at a reading width. `All` is fullscreen and sets its own.
const withMaxWidth: Decorator = (Story, context) =>
  context.parameters.layout === 'fullscreen' ? (
    <Story />
  ) : (
    <View style={{ maxWidth: STORY_MAX_WIDTH, width: '100%' }}>
      <Story />
    </View>
  );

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
  },
};

export default preview;
