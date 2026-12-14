import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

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
      <Text>Ada Lovelace</Text>
      <Badge variant="secondary">Admin</Badge>
    </XStack>
  ),
};

export const WithSeparator: StoryDefinition = {
  render: () => (
    <XStack gap={3} separator>
      <Text>Groceries</Text>
      <Text>Chores</Text>
      <Text>Calendar</Text>
    </XStack>
  ),
};
