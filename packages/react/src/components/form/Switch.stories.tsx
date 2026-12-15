import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Form } from './Form';
import { Switch, type SwitchProps } from './Switch';

const meta = {
  component: Switch,
  title: 'Forms/Switch',
} satisfies Meta<typeof Switch>;

export default meta;
type StoryDefinition = StoryObj;

const STATE_COLUMNS: {
  description?: string;
  key: string;
  label: string;
  props: Partial<SwitchProps>;
}[] = [
  { key: 'unchecked', label: 'Unchecked', props: {} },
  { key: 'checked', label: 'Checked', props: { defaultChecked: true } },
  {
    key: 'focus',
    label: 'Focus',
    props: { className: 'pseudo-focus-visible', defaultChecked: true },
  },
  {
    description: 'The thumb stretches',
    key: 'pressed',
    label: 'Pressed',
    props: { defaultChecked: true },
  },
  {
    key: 'invalid',
    label: 'Invalid',
    props: { 'aria-invalid': true, defaultChecked: true },
  },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const STATE_PROPS = Object.fromEntries(
  STATE_COLUMNS.map((state) => [state.key, state.props]),
) as Record<string, Partial<SwitchProps>>;

const SWITCH_ROWS = [{ key: 'switch', label: 'Switch' }];

function SwitchStateCell({ column }: ComponentMatrixCellProps) {
  return (
    // The label holds the pressed state, and `Switch` renders it.
    <div className={column.key === 'pressed' ? 'pseudo-active-all' : undefined}>
      <Switch label={column.label} {...STATE_PROPS[column.key]} />
    </div>
  );
}

export const Default: StoryDefinition = {
  args: { defaultChecked: true, label: 'Notifications' },
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [checked, setChecked] = React.useState(false);

    return (
      <div className="grid gap-3">
        <Switch checked={checked} label="Dark mode" onCheckedChange={setChecked} />
        <Text variant="small">Dark mode: {checked ? 'on' : 'off'}</Text>
      </div>
    );
  },
};

/** The field takes the `name`. The switch keeps its own label, so the field has none. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { productUpdates: true },
      resolver: zodResolver(z.object({ productUpdates: z.boolean() })),
    });

    return (
      <Form className="max-w-sm" form={form} onSubmit={() => form.reset()}>
        <Form.Field description="About one email a month." name="productUpdates">
          <Form.Switch label="Email me about new features" />
        </Form.Field>
        <Form.Button type="submit">Save preferences</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Switch">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={SwitchStateCell}
          cellWidth="8rem"
          columns={STATE_COLUMNS}
          rows={SWITCH_ROWS}
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            Right to left
          </Text>
          <div className="flex gap-6" dir="rtl">
            <Switch label="مطفأ" />
            <Switch defaultChecked label="مفعّل" />
          </div>
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
