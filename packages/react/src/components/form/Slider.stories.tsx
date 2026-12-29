import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { cn } from '../../lib/utils';
import { Button } from '../Button';
import { type ComponentMatrixCellProps, hitAreaClassName, Story } from '../helpers/Story';
import { Slider } from './Slider';

const meta = {
  component: Slider,
  subcomponents: {
    'Slider.Label': Slider.Label,
    'Slider.Marks': Slider.Marks,
    'Slider.Value': Slider.Value,
  },
  title: 'Forms/Slider',
} satisfies Meta<typeof Slider>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const MODE_ROWS = [
  { key: 'single', label: 'Single value' },
  { key: 'range', label: 'Range' },
  { key: 'labeled', label: 'With label' },
  { key: 'hover', label: 'Hover' },
  { description: 'Keyboard focus on the thumb', key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' },
];

const SCALE_COLUMNS = [
  { key: 'default', label: 'Default scale' },
  { key: 'stepped', label: 'Stepped marks' },
];

function SliderMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const isRange = row.key === 'range';
  const isStepped = column.key === 'stepped';
  const max = isStepped ? 12 : 100;
  const middle = isStepped ? 5 : 45;
  const value = isRange ? [max * 0.25, max * 0.75] : [middle];

  return (
    // `Review`'s pseudo-states parameter targets the thumb's input, which takes the focus.
    <div className="w-full min-w-48" data-pseudo-focus={row.key === 'focus' || undefined}>
      <Slider
        aria-label={`${row.key} ${column.key}`}
        classNames={{ thumb: row.key === 'hover' ? 'pseudo-hover' : undefined }}
        defaultValue={value}
        disabled={row.key === 'disabled'}
        max={max}
        step={isStepped ? 1 : undefined}
      >
        {['disabled', 'labeled'].includes(row.key) ? (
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

/**
 * An array value draws a thumb per number, named "Months minimum" and "Months maximum".
 * `Slider.Marks` sits after the slider and takes the same `max` and `step`.
 */
export const RangeWithMarks: StoryDefinition = {
  render: () => (
    <div className="max-w-sm">
      <Slider aria-label="Months" defaultValue={[3, 9]} max={12} step={1} />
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

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen', pseudo: { focusVisible: ['[data-pseudo-focus] input'] } },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Slider">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={SliderMatrixCell} columns={SCALE_COLUMNS} rows={MODE_ROWS} />
      </Story.Section>
      <Story.Section title="Edge cases">
        <Story.Anatomy
          legend={[
            {
              description: (
                <>
                  The <code>slider-control</code> padding. The visible track stays thin, but the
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
        <Slider
          aria-label="Vertical"
          className="mt-10 h-44"
          defaultValue={45}
          orientation="vertical"
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
