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

export const Default: StoryDefinition = {
  render: () => (
    <YStack className="max-w-sm" gap={3}>
      <Text>Account</Text>
      <Separator />
      <Text tone="muted">Manage your profile and preferences.</Text>
    </YStack>
  ),
};

/** A vertical separator takes its row's height: give the row one. */
export const Vertical: StoryDefinition = {
  render: () => (
    <XStack align="center" className="h-5" gap={3}>
      <Text>Docs</Text>
      <Separator orientation="vertical" />
      <Text>Components</Text>
      <Separator orientation="vertical" />
      <Text>Theming</Text>
    </XStack>
  ),
};
