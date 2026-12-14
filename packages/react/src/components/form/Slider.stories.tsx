import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { cn } from '../../lib/utils';
import { Button } from '../Button';
import { type ComponentMatrixCellProps, hitAreaClassName, Story } from '../helpers/Story';
import { Slider } from './Slider';

const meta = {
  component: Slider,
  title: 'components/Form/Slider',
} satisfies Meta<typeof Slider>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const MODE_ROWS = [
  { key: 'single', label: 'Single value' },
  { key: 'range', label: 'Range' },
  { key: 'labeled', label: 'With label' },
  { key: 'disabled', label: 'Disabled' },
];

const SCALE_COLUMNS = [
  { key: 'default', label: 'Default scale' },
  { key: 'stepped', label: 'Stepped marks' },
  { key: 'wide', label: 'Wide range' },
];

function SliderMatrixCell({ column, row }: ComponentMatrixCellProps) {
  return <SliderPreview columnKey={column.key} rowKey={row.key} />;
}

function SliderPreview({ columnKey, rowKey }: { columnKey: string; rowKey: string }) {
  const isRange = rowKey === 'range';
  const isStepped = columnKey === 'stepped';
  const max = columnKey === 'wide' ? 500 : isStepped ? 12 : 100;
  const value = isRange ? [max * 0.25, max * 0.75] : [max * 0.45];

  return (
    <div className="w-full min-w-48">
      <Slider
        aria-label={`${rowKey} ${columnKey}`}
        defaultValue={value}
        disabled={rowKey === 'disabled'}
        max={max}
        step={isStepped ? 1 : undefined}
      >
        {rowKey === 'labeled' ? (
          <div className="mb-3 flex items-center justify-between">
            <Slider.Label>Intensity</Slider.Label>
            <Slider.Value />
          </div>
        ) : null}
      </Slider>
      {isStepped ? <Slider.Marks labelInterval={2} max={max} step={1} /> : null}
    </div>
  );
}

export const Default: StoryDefinition = {
  args: { 'aria-label': 'Volume', className: 'max-w-sm', defaultValue: 40 },
};

export const WithLabel: StoryDefinition = {
  render: () => (
    <Slider className="max-w-sm" defaultValue={45}>
      <div className="mb-3 flex items-center justify-between">
        <Slider.Label>Intensity</Slider.Label>
        <Slider.Value />
      </div>
    </Slider>
  ),
};

/** An array value draws a thumb per number, named "Price minimum" and "Price maximum". */
export const Range: StoryDefinition = {
  render: () => <Slider aria-label="Price" className="max-w-sm" defaultValue={[20, 80]} />,
};

/** `Slider.Marks` sits after the slider and takes the same `max` and `step`. */
export const WithMarks: StoryDefinition = {
  render: () => (
    <div className="max-w-sm">
      <Slider aria-label="Months" defaultValue={6} max={12} step={1} />
      <Slider.Marks labelInterval={2} max={12} step={1} />
    </div>
  ),
};

/** `onValueChange` reports a number, or an array for a range. */
export const Controlled: StoryDefinition = {
  render: () => {
    const [volume, setVolume] = React.useState<number | readonly number[]>(40);

    return (
      <div className="flex max-w-sm flex-col items-start gap-2">
        <Slider onValueChange={setVolume} value={volume}>
          <div className="mb-3 flex items-center justify-between">
            <Slider.Label>Volume</Slider.Label>
            <Slider.Value />
          </div>
        </Slider>
        <Button onClick={() => setVolume(40)} size="sm" variant="outline">
          Reset
        </Button>
      </div>
    );
  },
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Slider">
      <Story.Section title="Modes and scales">
        <Story.Matrix Cell={SliderMatrixCell} columns={SCALE_COLUMNS} rows={MODE_ROWS} />
      </Story.Section>
      <Story.Section title="Anatomy">
        <Story.Anatomy
          legend={[
            {
              description: (
                <>
                  The <code>Slider.Control</code> padding. The visible track stays thin, but the
                  grabbable region extends above and below it.
                </>
              ),
              swatchClassName: 'bg-sky-500/15 outline outline-sky-500/40 outline-dashed',
              title: 'Bar hit area',
            },
            {
              description: (
                <>
                  A <code>::before</code> pseudo-element inset around the thumb, enlarging the grab
                  target without changing its visual size.
                </>
              ),
              swatchClassName: cn(hitAreaClassName, 'rounded-full'),
              title: 'Thumb hit area',
            },
          ]}
        >
          <Slider
            aria-label="anatomy"
            className={cn(
              'w-full max-w-lg',
              '[&_[data-slot=slider-control]]:rounded-md',
              '[&_[data-slot=slider-control]]:bg-sky-500/15',
              '[&_[data-slot=slider-control]]:outline',
              '[&_[data-slot=slider-control]]:outline-sky-500/40',
              '[&_[data-slot=slider-control]]:outline-dashed',
              '[&_[data-slot=slider-thumb]]:before:rounded-full',
              '[&_[data-slot=slider-thumb]]:before:bg-fuchsia-500/15',
              '[&_[data-slot=slider-thumb]]:before:outline',
              '[&_[data-slot=slider-thumb]]:before:outline-fuchsia-500/50',
              '[&_[data-slot=slider-thumb]]:before:outline-dashed',
            )}
            defaultValue={[45]}
          />
        </Story.Anatomy>
      </Story.Section>
    </Story.Layout>
  ),
};
