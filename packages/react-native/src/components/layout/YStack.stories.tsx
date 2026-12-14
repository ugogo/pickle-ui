import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Separator } from '../Separator';
import { Text } from '../Text';
import { YStack } from './YStack';

const meta = {
  component: YStack,
  title: 'components/Layout/YStack',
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

/** `separator` alone draws a `Separator`; a function draws its own, given the orientation. */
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
