import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { XStack } from './layout/x-stack';
import { YStack } from './layout/y-stack';
import { Separator } from './separator';
import { Text } from './text';

const meta = {
  component: Separator,
  title: 'Layout/Separator',
} satisfies Meta<typeof Separator>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

/** A vertical separator stretches to its row's height. */
export const Default: StoryDefinition = {
  render: () => (
    <YStack className="max-w-sm" gap={3}>
      <Text>Account</Text>
      <Text tone="muted">Manage your profile and preferences.</Text>
      <Separator />
      <XStack align="center" className="h-5" gap={3}>
        <Text>Profile</Text>
        <Separator orientation="vertical" />
        <Text>Billing</Text>
        <Separator orientation="vertical" />
        <Text>Security</Text>
      </XStack>
    </YStack>
  ),
};
