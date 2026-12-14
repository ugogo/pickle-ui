import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Story } from './helpers/Story';
import { Spinner } from './Spinner';
import { Text } from './Text';
import { XStack } from './XStack';

const meta = {
  component: Spinner,
  title: 'components/Spinner',
} satisfies Meta<typeof Spinner>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

/** Announced as "Loading" unless `accessibilityLabel` renames it. */
export const Default: StoryDefinition = {
  args: { accessibilityLabel: 'Loading projects' },
};

/** `aria-hidden` makes the spinner decorative when visible text says what is loading. */
export const WithLabel: StoryDefinition = {
  render: () => (
    <XStack align="center" gap={2}>
      <Spinner aria-hidden className="text-muted-foreground size-4" />
      <Text tone="muted">Loading your workspace…</Text>
    </XStack>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-3xl" title="Spinner">
      <Story.Section title="Sizes">
        <XStack align="center" gap={6}>
          <Spinner className="size-4" />
          <Spinner className="size-6" />
          <Spinner className="size-8" />
        </XStack>
      </Story.Section>
    </Story.Layout>
  ),
};
