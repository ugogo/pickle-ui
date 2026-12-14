import type { Meta, StoryObj } from '@storybook/react-vite';

import { Story } from './helpers/Story';
import { Spinner } from './Spinner';
import { Text } from './Text';

const meta = {
  component: Spinner,
  title: 'components/Spinner',
} satisfies Meta<typeof Spinner>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

export const Default: StoryDefinition = {
  args: { className: 'size-5' },
};

/** `aria-hidden` when visible text already says what is loading. */
export const WithLabel: StoryDefinition = {
  render: () => (
    <div className="flex items-center gap-2">
      <Spinner aria-hidden className="size-4" />
      <Text tone="muted" variant="body">
        Loading your workspace…
      </Text>
    </div>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Spinner">
      <Story.Section title="Sizes">
        <div className="flex items-center gap-6">
          <Spinner className="size-4" />
          <Spinner className="size-6" />
          <Spinner className="size-8" />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
