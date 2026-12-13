import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Story } from './helpers/Story';
import { XStack } from './XStack';

const meta = {
  component: XStack,
  parameters: { layout: 'fullscreen' },
  title: 'components/XStack',
} satisfies Meta<typeof XStack>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-6xl" title="XStack">
      <Story.Section title="Horizontal spacing">
        <XStack gap={3}>
          <Story.Item>Avatar</Story.Item>
          <Story.Item>Profile details</Story.Item>
          <Story.Item>Status</Story.Item>
        </XStack>
      </Story.Section>

      <Story.Section title="Distribution">
        <XStack
          align="center"
          className="border-border min-h-48 rounded-md border border-dashed p-4"
          justify="between"
        >
          <Story.Item>Leading action</Story.Item>
          <Story.Item>Trailing action</Story.Item>
        </XStack>
      </Story.Section>

      <Story.Section title="Separators">
        <XStack gap={3} separator>
          <Story.Item>Groceries</Story.Item>
          <Story.Item>Chores</Story.Item>
          <Story.Item>Calendar</Story.Item>
        </XStack>
      </Story.Section>

      <Story.Section title="Responsive override">
        <XStack className="max-sm:flex-col" gap={3}>
          <Story.Item>Horizontal by default</Story.Item>
          <Story.Item>Vertical below sm</Story.Item>
        </XStack>
      </Story.Section>
    </Story.Layout>
  ),
};
