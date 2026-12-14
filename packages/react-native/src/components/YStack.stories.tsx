import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Button } from './Button';
import { Story } from './helpers/Story';
import { Separator } from './Separator';
import { Text } from './Text';
import { YStack } from './YStack';

const meta = {
  component: YStack,
  title: 'components/YStack',
} satisfies Meta<typeof YStack>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

export const Default: StoryDefinition = {
  args: { gap: 1 },
  render: (args) => (
    <YStack {...args}>
      <Text variant="h4">Weekly digest</Text>
      <Text tone="muted">A summary of your lists, every Monday.</Text>
    </YStack>
  ),
};

export const WithSeparator: StoryDefinition = {
  render: () => (
    <YStack gap={3} separator>
      <Text>Groceries</Text>
      <Text>Chores</Text>
      <Text>Calendar</Text>
    </YStack>
  ),
};

/** A function draws the separator, given its orientation. */
export const CustomSeparator: StoryDefinition = {
  render: () => (
    <YStack
      gap={3}
      separator={({ orientation }) => (
        <Separator aria-hidden className="bg-primary" orientation={orientation} />
      )}
    >
      <Text>Groceries</Text>
      <Text>Chores</Text>
      <Text>Calendar</Text>
    </YStack>
  ),
};

/** A breakpoint class overrides the direction: the buttons sit in a row from `sm`. */
export const Responsive: StoryDefinition = {
  render: () => (
    <YStack className="sm:flex-row" gap={3}>
      <Button>Accept invite</Button>
      <Button variant="outline">Decline</Button>
    </YStack>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="YStack">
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
    </Story.Layout>
  ),
};
