import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Text } from '../Text';
import { YStack } from './YStack';

const meta = {
  component: YStack,
  title: 'Layout/YStack',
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
