import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconArrowUpRight, IconPencil, IconPointer, IconSquare } from '@tabler/icons-react';
import * as React from 'react';

import { cn } from '../lib/utils';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { YStack } from './layout/YStack';
import { Text } from './Text';
import { Toggle } from './Toggle';
import { ToggleGroup, type ToggleGroupProps } from './ToggleGroup';

const meta = {
  component: ToggleGroup,
  title: 'Actions/ToggleGroup',
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const ORIENTATION_COLUMNS: {
  key: NonNullable<ToggleGroupProps['orientation']>;
  label: string;
}[] = [
  { key: 'horizontal', label: 'Horizontal' },
  { key: 'vertical', label: 'Vertical' },
];

const VARIANT_ROWS: { key: NonNullable<ToggleGroupProps['variant']>; label: string }[] = [
  { key: 'ghost', label: 'Ghost' },
  { key: 'outline', label: 'Outline' },
  { key: 'secondary', label: 'Secondary' },
];

function GroupCell({
  column,
  row,
}: ComponentMatrixCellProps<typeof ORIENTATION_COLUMNS, typeof VARIANT_ROWS>) {
  return (
    <ToggleGroup
      aria-label="Tool"
      defaultValue={['arrow']}
      orientation={column.key}
      size="icon"
      variant={row.key}
    >
      <Toggle aria-label="Select" value="select">
        <Toggle.Icon icon={IconPointer} />
      </Toggle>
      <Toggle aria-label="Arrow" value="arrow">
        <Toggle.Icon icon={IconArrowUpRight} />
      </Toggle>
      <Toggle aria-label="Rectangle" value="rectangle">
        <Toggle.Icon icon={IconSquare} />
      </Toggle>
    </ToggleGroup>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <ToggleGroup aria-label="Tool" defaultValue={['select']} required size="icon">
      <Toggle aria-label="Select" value="select">
        <Toggle.Icon icon={IconPointer} />
      </Toggle>
      <Toggle aria-label="Arrow" value="arrow">
        <Toggle.Icon icon={IconArrowUpRight} />
      </Toggle>
      <Toggle aria-label="Rectangle" value="rectangle">
        <Toggle.Icon icon={IconSquare} />
      </Toggle>
      <Toggle aria-label="Draw" value="draw">
        <Toggle.Icon icon={IconPencil} />
      </Toggle>
    </ToggleGroup>
  ),
};

/** The value is an array. With one toggle on, keep its first item. */
export const Controlled: StoryDefinition = {
  render: () => {
    const [view, setView] = React.useState('week');

    return (
      <YStack gap={3}>
        <ToggleGroup
          aria-label="View"
          onValueChange={([nextView]) => setView(nextView)}
          required
          value={[view]}
        >
          <Toggle value="day">Day</Toggle>
          <Toggle value="week">Week</Toggle>
          <Toggle value="month">Month</Toggle>
        </ToggleGroup>
        <Text tone="muted">Your calendar shows one {view}.</Text>
      </YStack>
    );
  },
};

/** A `style` keeps a background of its own on hover and while on. Mark the one on with a ring. */
export const Swatches: StoryDefinition = {
  render: () => (
    <ToggleGroup
      aria-label="Color"
      className={cn(
        'gap-3 *:rounded-full *:forced-color-adjust-none',
        '*:ring-offset-background *:ring-offset-2 *:data-pressed:ring-2',
      )}
      defaultValue={['blue']}
      required
      size="icon-xs"
    >
      <Toggle aria-label="Red" style={{ backgroundColor: '#ef4444' }} value="red" />
      <Toggle aria-label="Amber" style={{ backgroundColor: '#f59e0b' }} value="amber" />
      <Toggle aria-label="Green" style={{ backgroundColor: '#22c55e' }} value="green" />
      <Toggle aria-label="Blue" style={{ backgroundColor: '#3b82f6' }} value="blue" />
    </ToggleGroup>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="ToggleGroup">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={GroupCell} columns={ORIENTATION_COLUMNS} rows={VARIANT_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
