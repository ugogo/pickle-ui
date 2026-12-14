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
  title: 'components/Form/Checkbox',
} satisfies Meta<typeof Checkbox>;

export default meta;
type CheckboxSize = NonNullable<CheckboxProps['size']>;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS: {
  description: string;
  key: string;
  label: string;
  props: Partial<CheckboxProps>;
}[] = [
  { description: 'The default', key: 'unchecked', label: 'Unchecked', props: {} },
  {
    description: 'defaultChecked',
    key: 'checked',
    label: 'Checked',
    props: { defaultChecked: true },
  },
  {
    description: 'indeterminate',
    key: 'indeterminate',
    label: 'Mixed',
    props: { indeterminate: true },
  },
  {
    description: 'Keyboard focus',
    key: 'focus',
    label: 'Focus',
    props: { className: 'pseudo-focus-visible', defaultChecked: true },
  },
  {
    description: 'aria-invalid',
    key: 'invalid',
    label: 'Invalid',
    props: { 'aria-invalid': true, defaultChecked: true },
  },
  { description: 'disabled', key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const SIZE_ROWS: {
  description: string;
  key: CheckboxSize;
  label: string;
}[] = [
  { description: 'size="md", the default', key: 'md', label: 'Medium' },
  { description: 'size="sm"', key: 'sm', label: 'Small' },
];

const STATE_PROPS = Object.fromEntries(
  STATE_COLUMNS.map((state) => [state.key, state.props]),
) as Record<string, Partial<CheckboxProps>>;

function CheckboxLabelCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Checkbox label={column.label} size={row.key as CheckboxSize} {...STATE_PROPS[column.key]} />
  );
}

function CheckboxStateCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Checkbox
      aria-label={`${row.label} ${column.label}`}
      size={row.key as CheckboxSize}
      {...STATE_PROPS[column.key]}
    />
  );
}

export const Default: StoryDefinition = {
  args: { label: 'Accept terms' },
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [checked, setChecked] = React.useState(true);

    return (
      <div className="grid gap-3">
        <Checkbox checked={checked} label="Email me a receipt" onCheckedChange={setChecked} />
        <Text variant="small">Receipt: {checked ? 'on' : 'off'}</Text>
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
      <Form className="max-w-sm" form={form} onSubmit={() => form.reset()}>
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Checkbox">
      <Story.Section title="Sizes and states">
        <Story.Matrix
          Cell={CheckboxStateCell}
          cellWidth="8rem"
          columns={STATE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>

      <Story.Section title="With a label">
        <Story.Matrix
          Cell={CheckboxLabelCell}
          cellWidth="8rem"
          columns={STATE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
