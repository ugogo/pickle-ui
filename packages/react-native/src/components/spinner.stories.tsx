import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { type ComponentMatrixCellProps, Story } from './helpers/story';
import { XStack } from './layout/x-stack';
import { Spinner } from './spinner';
import { Text } from './text';

const meta = {
  component: Spinner,
  title: 'Feedback/Spinner',
} satisfies Meta<typeof Spinner>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

// The keys are the classes: written out in full so Uniwind finds them.
const SIZE_COLUMNS = [
  { description: '16px', key: 'size-4', label: 'size-4' },
  { description: '24px', key: 'size-6', label: 'size-6' },
  { description: '32px', key: 'size-8', label: 'size-8' },
];

const COLOR_ROWS = [
  { key: 'text-foreground', label: 'Default' },
  {
    description: 'text-muted-foreground',
    key: 'text-muted-foreground',
    label: 'Muted',
  },
];

function SpinnerCell({ column, row }: ComponentMatrixCellProps) {
  return <Spinner className={`${column.key} ${row.key}`} />;
}

/** Announced as "Loading" unless `accessibilityLabel` renames it. */
export const Default: StoryDefinition = {
  args: {},
};

/** `aria-hidden` makes the spinner decorative when visible text says what is loading. */
export const WithLabel: StoryDefinition = {
  render: () => (
    <XStack align="center" gap={2}>
      <Spinner aria-hidden className="text-muted-foreground size-4" />
      <Text tone="muted">Loading your workspace…</Text>
    </XStack>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Spinner">
      <Story.Section title="Sizes">
        <Story.Matrix Cell={SpinnerCell} columns={SIZE_COLUMNS} rows={COLOR_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
