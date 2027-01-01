import type { Meta, StoryObj } from '@storybook/react-vite';

import { cn } from '../lib/utils';
import { type ComponentMatrixCellProps, Story } from './helpers/story';
import { Spinner } from './spinner';
import { Text } from './text';

const meta = {
  component: Spinner,
  title: 'Feedback/Spinner',
} satisfies Meta<typeof Spinner>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const SIZE_COLUMNS = [
  { description: '16px', key: 'size-4', label: 'size-4' },
  { description: '24px', key: 'size-6', label: 'size-6' },
  { description: '32px', key: 'size-8', label: 'size-8' },
];

const COLOR_ROWS = [
  { key: 'default', label: 'Default' },
  { description: 'text-muted-foreground', key: 'muted', label: 'Muted' },
];

function SizeCell({ column, row }: ComponentMatrixCellProps) {
  return <Spinner className={cn(column.key, row.key === 'muted' && 'text-muted-foreground')} />;
}

export const Default: StoryDefinition = {
  args: {},
};

/** `aria-hidden` when visible text already says what is loading. */
export const WithLabel: StoryDefinition = {
  render: () => (
    <div className="flex items-center gap-2">
      <Spinner aria-hidden className="text-muted-foreground size-4" />
      <Text tone="muted" variant="body">
        Loading your workspace…
      </Text>
    </div>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Spinner">
      <Story.Section title="Sizes">
        <Story.Matrix Cell={SizeCell} columns={SIZE_COLUMNS} rows={COLOR_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
