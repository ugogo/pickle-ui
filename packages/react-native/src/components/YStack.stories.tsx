import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Story } from './helpers/Story';
import { Separator } from './Separator';
import { YStack } from './YStack';

const meta = {
  component: YStack,
  parameters: { layout: 'fullscreen' },
  title: 'components/YStack',
} satisfies Meta<typeof YStack>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-6xl" title="YStack">
      <Story.Section title="Vertical spacing">
        <YStack gap={3}>
          <Story.Item>Avatar</Story.Item>
          <Story.Item>Profile details</Story.Item>
          <Story.Item>Status</Story.Item>
        </YStack>
      </Story.Section>

      <Story.Section title="Distribution">
        <YStack
          align="center"
          className="border-border min-h-48 rounded-md border border-dashed p-4"
          justify="between"
        >
          <Story.Item>Leading action</Story.Item>
          <Story.Item>Trailing action</Story.Item>
        </YStack>
      </Story.Section>

      <Story.Section title="Separators">
        <YStack gap={3} separator>
          <Story.Item>Groceries</Story.Item>
          <Story.Item>Chores</Story.Item>
          <Story.Item>Calendar</Story.Item>
        </YStack>
      </Story.Section>

      <Story.Section title="Custom separators">
        <YStack
          gap={3}
          separator={({ orientation }) => (
            <Separator aria-hidden className="bg-primary" orientation={orientation} />
          )}
        >
          <Story.Item>Groceries</Story.Item>
          <Story.Item>Chores</Story.Item>
          <Story.Item>Calendar</Story.Item>
        </YStack>
      </Story.Section>

      <Story.Section title="Responsive override">
        <YStack className="sm:flex-row" gap={3}>
          <Story.Item>Vertical by default</Story.Item>
          <Story.Item>Horizontal from sm</Story.Item>
        </YStack>
      </Story.Section>
    </Story.Layout>
  ),
};
