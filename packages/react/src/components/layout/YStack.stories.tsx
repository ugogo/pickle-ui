import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../Button';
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
  args: { align: 'start', gap: 3 },
  render: (args) => (
    <YStack {...args}>
      <Text variant="h4">Invite your team</Text>
      <Text tone="muted">Members can edit every list in this workspace.</Text>
      <Button>Send invitations</Button>
    </YStack>
  ),
};

/**
 * `separator` alone draws the default one. A decorative separator of your own
 * takes `aria-hidden`, as the default one does.
 */
export const CustomSeparator: StoryDefinition = {
  render: () => (
    <YStack
      className="max-w-sm"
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
