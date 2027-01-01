import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Button } from '../button';
import { Text } from '../text';
import { YStack } from './y-stack';

const meta = {
  component: YStack,
  title: 'Layout/YStack',
} satisfies Meta<typeof YStack>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

export const Default: StoryDefinition = {
  args: { align: 'start', gap: 3 },
  render: (args) => (
    <YStack {...args}>
      <Text variant="h4">Invite your team</Text>
      <Text tone="muted">Members can edit every list in this workspace.</Text>
      <Button>Send invitations</Button>
    </YStack>
  ),
};

export const WithSeparator: StoryDefinition = {
  render: () => (
    <YStack className="max-w-sm" gap={3} separator>
      <Text>Groceries</Text>
      <Text>Chores</Text>
      <Text>Calendar</Text>
    </YStack>
  ),
};
