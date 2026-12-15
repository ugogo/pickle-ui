import type { Meta, StoryObj } from '@storybook/react-vite';

import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Progress } from './Progress';

const meta = {
  // `value` is required, so stories written with `render` need one.
  args: { value: 50 },
  component: Progress,
  subcomponents: {
    'Progress.Indicator': Progress.Indicator,
    'Progress.Label': Progress.Label,
    'Progress.Track': Progress.Track,
    'Progress.Value': Progress.Value,
  },
  title: 'Feedback/Progress',
} satisfies Meta<typeof Progress>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const VALUE_ROWS = [{ key: 'default', label: 'Default' }];

const STATE_COLUMNS = [
  { key: '50', label: '50%' },
  { key: '100', label: 'Complete' },
  {
    description: 'value={null}, while the duration is unknown',
    key: 'indeterminate',
    label: 'Indeterminate',
  },
];

/** Without children, the root draws its own track, and `aria-label` names it. */
function ProgressValueCell({ column }: ComponentMatrixCellProps) {
  return (
    <Progress
      aria-label={column.label}
      value={column.key === 'indeterminate' ? null : Number(column.key)}
    />
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <Progress className="max-w-sm grid-cols-[1fr_auto]" value={72}>
      <Progress.Label>Uploading photos</Progress.Label>
      <Progress.Value />
      <Progress.Track className="col-span-2">
        <Progress.Indicator />
      </Progress.Track>
    </Progress>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Progress">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={ProgressValueCell}
          cellWidth="10rem"
          columns={STATE_COLUMNS}
          rows={VALUE_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
