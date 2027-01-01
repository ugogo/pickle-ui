import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import {
  IconAlignCenter,
  IconAlignLeft,
  IconAlignRight,
  IconArrowUpRight,
  IconPointer,
  IconSquare,
  IconVolumeOff,
} from '@tabler/icons-react-native';
import * as React from 'react';
import { useForm } from 'react-hook-form';

import { cn } from '../lib/cn';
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
  { key: 'off-disabled', label: 'Off, disabled', props: { disabled: true } },
  { key: 'on', label: 'On', props: { pressed: true } },
  { key: 'on-disabled', label: 'On, disabled', props: { disabled: true, pressed: true } },
];

const GROUP_COLUMNS: { key: string; label: string; props: ToggleGroupProps }[] = [
  { key: 'horizontal', label: 'Horizontal', props: {} },
  { key: 'vertical', label: 'Vertical', props: { orientation: 'vertical' } },
  { key: 'invalid', label: 'Invalid', props: { invalid: true } },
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
      accessibilityLabel="Tool"
      defaultValue={['arrow']}
      size="icon"
      variant={row.key}
      {...column.props}
    >
      <Toggle accessibilityLabel="Select" value="select">
        <Toggle.Icon icon={IconPointer} />
      </Toggle>
      <Toggle accessibilityLabel="Arrow" value="arrow">
        <Toggle.Icon icon={IconArrowUpRight} />
      </Toggle>
      <Toggle accessibilityLabel="Rectangle" value="rectangle">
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
    <Toggle accessibilityLabel="Mute" className="self-start" size="icon">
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
          accessibilityLabel="View"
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

/** A `style` keeps a background of its own while on. Mark the one on with an outline. */
export const Swatches: StoryDefinition = {
  render: () => {
    const [color, setColor] = React.useState('blue');

    const swatches = [
      { backgroundColor: '#ef4444', label: 'Red', value: 'red' },
      { backgroundColor: '#f59e0b', label: 'Amber', value: 'amber' },
      { backgroundColor: '#22c55e', label: 'Green', value: 'green' },
      { backgroundColor: '#3b82f6', label: 'Blue', value: 'blue' },
    ];

    return (
      <Toggle.Group
        accessibilityLabel="Color"
        className="gap-3"
        onValueChange={([nextColor]) => setColor(nextColor)}
        required
        size="icon-xs"
        value={[color]}
        variant="ghost"
      >
        {swatches.map(({ backgroundColor, label, value }) => (
          <Toggle
            accessibilityLabel={label}
            className={cn(
              'rounded-full',
              color === value && 'outline-foreground outline-2 outline-offset-2',
            )}
            key={value}
            style={{ backgroundColor }}
            value={value}
          />
        ))}
      </Toggle.Group>
    );
  },
};

/** The form holds the value itself, without the array. With `multiple`, it holds the array. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({ defaultValues: { alignment: 'left' } });

    return (
      <Form className="max-w-sm" form={form} onSubmit={(values) => form.reset(values)}>
        <Form.Field description="For every new page." label="Text alignment" name="alignment">
          <Form.ToggleGroup required size="icon">
            <Toggle accessibilityLabel="Left" value="left">
              <Toggle.Icon icon={IconAlignLeft} />
            </Toggle>
            <Toggle accessibilityLabel="Center" value="center">
              <Toggle.Icon icon={IconAlignCenter} />
            </Toggle>
            <Toggle accessibilityLabel="Right" value="right">
              <Toggle.Icon icon={IconAlignRight} />
            </Toggle>
          </Form.ToggleGroup>
        </Form.Field>
        <Form.Button className="self-start">Save preferences</Form.Button>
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
