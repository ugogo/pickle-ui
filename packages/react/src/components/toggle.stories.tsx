import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  IconAlignCenter,
  IconAlignLeft,
  IconAlignRight,
  IconArrowUpRight,
  IconPointer,
  IconSquare,
  IconVolumeOff,
} from '@tabler/icons-react';
import * as React from 'react';
import { useForm } from 'react-hook-form';

import { cn } from '../lib/utils';
import { Form } from './form/form';
import { type ComponentMatrixCellProps, Story } from './helpers/story';
import { YStack } from './layout/y-stack';
import { Text } from './text';
import { Toggle, type ToggleGroupProps, type ToggleProps } from './toggle';

const meta = {
  component: Toggle,
  subcomponents: { 'Toggle.Group': Toggle.Group, 'Toggle.Icon': Toggle.Icon },
  title: 'Actions/Toggle',
} satisfies Meta<typeof Toggle>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS: { key: string; label: string; props: ToggleProps }[] = [
  { key: 'off', label: 'Off', props: {} },
  { key: 'off-hover', label: 'Off, hover', props: { className: 'pseudo-hover' } },
  { key: 'off-disabled', label: 'Off, disabled', props: { disabled: true } },
  { key: 'on', label: 'On', props: { pressed: true } },
  { key: 'on-hover', label: 'On, hover', props: { className: 'pseudo-hover', pressed: true } },
  { key: 'on-disabled', label: 'On, disabled', props: { disabled: true, pressed: true } },
];

const GROUP_COLUMNS: { key: string; label: string; props: ToggleGroupProps }[] = [
  { key: 'horizontal', label: 'Horizontal', props: {} },
  { key: 'vertical', label: 'Vertical', props: { orientation: 'vertical' } },
  { key: 'invalid', label: 'Invalid', props: { 'aria-invalid': true } },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const VARIANT_ROWS: { key: NonNullable<ToggleProps['variant']>; label: string }[] = [
  { key: 'outline', label: 'Outline' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'ghost', label: 'Ghost' },
];

function GroupCell({
  column,
  row,
}: ComponentMatrixCellProps<typeof GROUP_COLUMNS, typeof VARIANT_ROWS>) {
  return (
    <Toggle.Group
      aria-label="Tool"
      defaultValue={['arrow']}
      size="icon"
      variant={row.key}
      {...column.props}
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
    </Toggle.Group>
  );
}

function StateCell({
  column,
  row,
}: ComponentMatrixCellProps<typeof STATE_COLUMNS, typeof VARIANT_ROWS>) {
  return (
    <Toggle variant={row.key} {...column.props}>
      <Toggle.Icon icon={IconVolumeOff} />
      Mute
    </Toggle>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <Toggle aria-label="Mute" size="icon">
      <Toggle.Icon icon={IconVolumeOff} />
    </Toggle>
  ),
};

/** Toggles that share one value, an array. With one toggle on, keep its first item. */
export const Group: StoryDefinition = {
  render: () => {
    const [view, setView] = React.useState('week');

    return (
      <YStack gap={3}>
        <Toggle.Group
          aria-label="View"
          onValueChange={([nextView]) => setView(nextView)}
          required
          value={[view]}
        >
          <Toggle value="day">Day</Toggle>
          <Toggle value="week">Week</Toggle>
          <Toggle value="month">Month</Toggle>
        </Toggle.Group>
        <Text tone="muted">Your calendar shows one {view}.</Text>
      </YStack>
    );
  },
};

/** A `style` keeps a background of its own on hover and while on. Mark the one on with a ring. */
export const Swatches: StoryDefinition = {
  render: () => (
    <Toggle.Group
      aria-label="Color"
      className={cn(
        'gap-3 *:rounded-full *:forced-color-adjust-none',
        '*:ring-offset-background *:ring-offset-2 *:data-pressed:ring-2',
      )}
      defaultValue={['blue']}
      required
      size="icon-xs"
      variant="ghost"
    >
      <Toggle aria-label="Red" style={{ backgroundColor: '#ef4444' }} value="red" />
      <Toggle aria-label="Amber" style={{ backgroundColor: '#f59e0b' }} value="amber" />
      <Toggle aria-label="Green" style={{ backgroundColor: '#22c55e' }} value="green" />
      <Toggle aria-label="Blue" style={{ backgroundColor: '#3b82f6' }} value="blue" />
    </Toggle.Group>
  ),
};

/** The form holds the value itself, without the array. With `multiple`, it holds the array. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({ defaultValues: { alignment: 'left' } });

    return (
      <Form className="max-w-sm" form={form} onSubmit={(values) => form.reset(values)}>
        <Form.Field description="For every new page." label="Text alignment" name="alignment">
          <Form.ToggleGroup required size="icon">
            <Toggle aria-label="Left" value="left">
              <Toggle.Icon icon={IconAlignLeft} />
            </Toggle>
            <Toggle aria-label="Center" value="center">
              <Toggle.Icon icon={IconAlignCenter} />
            </Toggle>
            <Toggle aria-label="Right" value="right">
              <Toggle.Icon icon={IconAlignRight} />
            </Toggle>
          </Form.ToggleGroup>
        </Form.Field>
        <Form.Button type="submit">Save preferences</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Toggle">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={StateCell} columns={STATE_COLUMNS} rows={VARIANT_ROWS} title="Toggle" />
        <Story.Matrix
          Cell={GroupCell}
          columns={GROUP_COLUMNS}
          rows={VARIANT_ROWS}
          title="Toggle.Group"
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
