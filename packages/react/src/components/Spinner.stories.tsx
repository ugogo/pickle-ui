import type { Meta, StoryObj } from '@storybook/react-vite';

import { cn } from '../lib/utils';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Spinner } from './Spinner';
import { Text } from './Text';

const meta = {
  component: Spinner,
  title: 'Feedback/Spinner',
} satisfies Meta<typeof Spinner>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const SIZE_COLUMNS = [
  { description: '16px, beside body text', key: 'size-4', label: 'size-4' },
  { description: '24px', key: 'size-6', label: 'size-6' },
  { description: '32px, for a loading page', key: 'size-8', label: 'size-8' },
];

const COLOR_ROWS = [
  { description: 'The color of the text around it', key: 'inherited', label: 'Inherited' },
  { description: 'text-muted-foreground', key: 'muted', label: 'Muted' },
];

function SizeCell({ column, row }: ComponentMatrixCellProps) {
  return <Spinner className={cn(column.key, row.key === 'muted' && 'text-muted-foreground')} />;
}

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
