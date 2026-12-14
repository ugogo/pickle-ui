import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { XStack } from './layout/XStack';
import { YStack } from './layout/YStack';
import { Separator } from './Separator';
import { Text } from './Text';

const meta = {
  component: Separator,
  title: 'components/Separator',
} satisfies Meta<typeof Separator>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

/** A vertical separator takes its row's height: give the row one. */
export const Default: StoryDefinition = {
  render: () => (
    <YStack className="max-w-sm" gap={3}>
      <Text>Account</Text>
      <Separator />
      <XStack align="center" className="h-5" gap={3}>
        <Text tone="muted">Profile</Text>
        <Separator orientation="vertical" />
        <Text tone="muted">Preferences</Text>
      </XStack>
    </YStack>
  ),
};
