import type { Meta, StoryObj } from '@storybook/react-vite';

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
    <div className="flex max-w-sm flex-col gap-3">
      <Text variant="body">Account</Text>
      <Separator />
      <Text tone="muted" variant="body">
        Manage your profile and preferences.
      </Text>
    </div>
  ),
};

/** A vertical separator stretches to its flex parent, unless it has a height class. */
export const Vertical: StoryDefinition = {
  render: () => (
    <div className="flex h-5 items-center gap-3">
      <Text variant="body">Docs</Text>
      <Separator orientation="vertical" />
      <Text variant="body">Components</Text>
      <Separator orientation="vertical" />
      <Text variant="body">Theming</Text>
    </div>
  ),
};
