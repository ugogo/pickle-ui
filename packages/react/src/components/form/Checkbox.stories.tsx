import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Checkbox, type CheckboxProps } from './Checkbox';
import { Form } from './Form';

const meta = {
  component: Checkbox,
  title: 'Forms/Checkbox',
} satisfies Meta<typeof Checkbox>;

export default meta;
type CheckboxSize = NonNullable<CheckboxProps['size']>;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS: {
  description?: string;
  key: string;
  label: string;
  props: Partial<CheckboxProps>;
}[] = [
  { key: 'unchecked', label: 'Unchecked', props: {} },
  { key: 'checked', label: 'Checked', props: { defaultChecked: true } },
  {
    description: 'indeterminate',
    key: 'indeterminate',
    label: 'Mixed',
    props: { indeterminate: true },
  },
  {
    key: 'focus',
    label: 'Focus',
    props: { className: 'pseudo-focus-visible', defaultChecked: true },
  },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const SIZE_ROWS = [
  { description: 'size="sm"', key: 'sm', label: 'Small' },
  { description: 'size="md", the default', key: 'md', label: 'Medium' },
  { description: 'label, at the default size', key: 'label', label: 'With a label' },
  { description: 'aria-invalid, at the default size', key: 'invalid', label: 'Invalid' },
];

function CheckboxStateCell({ column, row }: ComponentMatrixCellProps<typeof STATE_COLUMNS>) {
  if (row.key === 'label') {
    return <Checkbox label={column.label} {...column.props} />;
  }

  const isInvalid = row.key === 'invalid';

  return (
    <Checkbox
      aria-invalid={isInvalid || undefined}
      aria-label={`${row.label} ${column.label}`}
      size={isInvalid ? 'md' : (row.key as CheckboxSize)}
      {...column.props}
    />
  );
}

export const Default: StoryDefinition = {
  args: { label: 'Accept terms' },
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [isChecked, setChecked] = React.useState(true);

    return (
      <div className="grid gap-3">
        <Checkbox checked={isChecked} label="Email me a receipt" onCheckedChange={setChecked} />
        <Text variant="small">Receipt: {isChecked ? 'on' : 'off'}</Text>
      </div>
    );
  },
};

/** The field takes the `name`. The checkbox keeps its own label, so the field has none. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { terms: false },
      resolver: zodResolver(
        z.object({
          terms: z.boolean().refine(Boolean, 'Accept the terms to continue.'),
        }),
      ),
    });

    return (
      <Form className="max-w-sm" form={form} onSubmit={(values) => form.reset(values)}>
        <Form.Field name="terms">
          <Form.Checkbox
            label={
              <>
                I agree to the{' '}
                <a className="underline" href="#terms">
                  terms of service
                </a>
                , including the billing terms.
              </>
            }
          />
        </Form.Field>
        <Form.Button type="submit">Create account</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Checkbox">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={CheckboxStateCell} columns={STATE_COLUMNS} rows={SIZE_ROWS} />
      </Story.Section>
      <Story.Section title="Edge cases">
        <div className="grid max-w-60 gap-3">
          <Checkbox label="A label that wraps keeps its control on its first line" />
          <Checkbox label="A label that wraps keeps its control on its first line" size="sm" />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
