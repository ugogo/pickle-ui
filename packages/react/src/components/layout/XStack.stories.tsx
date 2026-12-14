import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from '../Avatar';
import { Badge } from '../Badge';
import { Text } from '../Text';
import { XStack } from './XStack';

const meta = {
  component: XStack,
  title: 'components/Layout/XStack',
} satisfies Meta<typeof XStack>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

export const Default: StoryDefinition = {
  args: { align: 'center', gap: 3 },
  render: (args) => (
    <XStack {...args}>
      <Avatar>
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar>
      <div>
        <Text>Ada Lovelace</Text>
        <Text tone="muted" variant="small">
          ada@example.com
        </Text>
      </div>
      <Badge variant="success">Active</Badge>
    </XStack>
  ),
};

/** `separator` also takes a function that returns the node to put between two children. */
export const WithSeparators: StoryDefinition = {
  render: () => (
    <XStack gap={3} separator>
      <Text>Groceries</Text>
      <Text>Chores</Text>
      <Text>Calendar</Text>
    </XStack>
  ),
};
