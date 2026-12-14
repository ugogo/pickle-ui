import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Checkbox } from './Checkbox';
import { CheckboxGroup, type CheckboxGroupProps } from './CheckboxGroup';
import { Form } from './Form';

const meta = {
  component: CheckboxGroup,
  title: 'components/Form/CheckboxGroup',
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const FRAMEWORKS = [
  { label: 'Next.js', value: 'next' },
  { label: 'Vite', value: 'vite' },
  { label: 'Astro', value: 'astro' },
];

const STATE_COLUMNS: {
  description: string;
  key: string;
  label: string;
  props: Partial<CheckboxGroupProps>;
}[] = [
  { description: 'Nothing checked', key: 'empty', label: 'Empty', props: {} },
  {
    description: 'An array of the checked values',
    key: 'checked',
    label: 'Checked',
    props: { defaultValue: ['next', 'astro'] },
  },
  {
    description: 'Every checkbox',
    key: 'disabled',
    label: 'Disabled',
    props: { defaultValue: ['vite'], disabled: true },
  },
];

const LAYOUT_ROWS = [
  { description: 'One checkbox per value', key: 'list', label: 'List' },
  {
    description: 'A parent checkbox checks or clears allValues',
    key: 'parent',
    label: 'Parent',
  },
];

const STATE_PROPS = Object.fromEntries(
  STATE_COLUMNS.map((column) => [column.key, column.props]),
) as Record<string, Partial<CheckboxGroupProps>>;

function CheckboxGroupCell({ column, row }: ComponentMatrixCellProps) {
  const withParent = row.key === 'parent';

  return (
    <CheckboxGroup
      allValues={withParent ? FRAMEWORKS.map((framework) => framework.value) : undefined}
      aria-label={`${row.label} ${column.label}`}
      {...STATE_PROPS[column.key]}
    >
      {withParent ? <Checkbox label="All frameworks" parent /> : null}
      {FRAMEWORKS.map((framework) => (
        <Checkbox
          className={withParent ? 'ms-6' : undefined}
          key={framework.value}
          label={framework.label}
          value={framework.value}
        />
      ))}
    </CheckboxGroup>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <CheckboxGroup aria-label="Frameworks" defaultValue={['vite']}>
      <Checkbox label="Next.js" value="next" />
      <Checkbox label="Vite" value="vite" />
      <Checkbox label="Astro" value="astro" />
    </CheckboxGroup>
  ),
};

/** A `Checkbox` with `parent` checks or clears every value in `allValues`. */
export const WithParent: StoryDefinition = {
  render: () => (
    <CheckboxGroup
      allValues={['next', 'vite', 'astro']}
      aria-label="Frameworks"
      defaultValue={['next']}
    >
      <Checkbox label="All frameworks" parent />
      <Checkbox className="ms-6" label="Next.js" value="next" />
      <Checkbox className="ms-6" label="Vite" value="vite" />
      <Checkbox className="ms-6" label="Astro" value="astro" />
    </CheckboxGroup>
  ),
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [value, setValue] = React.useState(['email']);

    return (
      <div className="grid gap-3">
        <CheckboxGroup aria-label="Notify me by" onValueChange={setValue} value={value}>
          <Checkbox label="Email" value="email" />
          <Checkbox label="SMS" value="sms" />
          <Checkbox label="Push" value="push" />
        </CheckboxGroup>
        <Text variant="small">Selected: {value.join(', ') || 'none'}</Text>
      </div>
    );
  },
};

/** The form value is the array of checked values. The checkboxes stay plain `Checkbox`. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { channels: ['email'] },
      resolver: zodResolver(
        z.object({
          channels: z.array(z.string()).min(1, 'Pick at least one channel.'),
        }),
      ),
    });

    return (
      <Form className="max-w-sm" form={form} onSubmit={() => form.reset()}>
        <Form.Field description="For account alerts." label="Notify me by" name="channels">
          <Form.CheckboxGroup>
            <Checkbox label="Email" value="email" />
            <Checkbox label="SMS" value="sms" />
            <Checkbox label="Push" value="push" />
          </Form.CheckboxGroup>
        </Form.Field>
        <Form.Button type="submit">Save preferences</Form.Button>
      </Form>
    );
  },
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="CheckboxGroup">
      <Story.Section title="States">
        <Story.Matrix
          Cell={CheckboxGroupCell}
          cellWidth="12rem"
          columns={STATE_COLUMNS}
          rows={LAYOUT_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
