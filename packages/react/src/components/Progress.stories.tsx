import type { Meta, StoryObj } from '@storybook/react-vite';

import { useEffect, useState } from 'react';

import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Progress } from './Progress';
import { Text } from './Text';

const meta = {
  // `value` is required, so stories written with `render` need one.
  args: { value: 50 },
  component: Progress,
  title: 'components/Progress',
} satisfies Meta<typeof Progress>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const VALUE_ROWS = [{ key: 'default', label: 'Default' }];

const STATE_COLUMNS = [
  { key: '25', label: '25%' },
  { key: '50', label: '50%' },
  { key: '75', label: '75%' },
  { key: '100', label: 'Complete' },
];

function AnimatedProgress() {
  const [value, setValue] = useState(20);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setValue((current) => (current >= 100 ? 0 : Math.min(100, current + 10)));
    }, 900);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <Progress className="max-w-sm grid-cols-[1fr_auto]" value={value}>
      <Progress.Label>Export data</Progress.Label>
      <Progress.Value />
      <Progress.Track className="col-span-2">
        <Progress.Indicator />
      </Progress.Track>
    </Progress>
  );
}

function ProgressValueCell({ column }: ComponentMatrixCellProps) {
  return <Progress value={Number(column.key)} />;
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

/** Without children, the root draws its own track, and `aria-label` names it. */
export const WithoutLabel: StoryDefinition = {
  render: () => <Progress aria-label="Storage used" className="max-w-sm" value={45} />,
};

/** `value={null}` sweeps a short bar while the duration is unknown. */
export const Indeterminate: StoryDefinition = {
  render: () => (
    <Progress className="max-w-sm" value={null}>
      <Progress.Label>Preparing the export</Progress.Label>
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Progress">
      <Story.Section title="Values">
        <Story.Matrix
          Cell={ProgressValueCell}
          cellWidth="10rem"
          columns={STATE_COLUMNS}
          rows={VALUE_ROWS}
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            A value that changes every 900ms
          </Text>
          <AnimatedProgress />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
