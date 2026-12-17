import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Button } from '../Button';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { XStack } from '../layout/XStack';
import { Form } from './Form';
import { Input } from './Input';

const meta = {
  component: Input,
  title: 'Forms/Input',
} satisfies Meta<typeof Input>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS = [
  { key: 'empty', label: 'Empty' },
  { key: 'filled', label: 'Filled' },
  { key: 'hover', label: 'Hover' },
  { key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' },
];

const STATE_CLASS_NAMES: Record<string, string> = {
  focus: 'pseudo-focus-visible',
  hover: 'pseudo-hover',
};

const TYPE_ROWS = [
  { description: 'General text input', key: 'text', label: 'Text' },
  { description: 'Keyboard hint for email', key: 'email', label: 'Email' },
  { description: 'Masked text entry', key: 'password', label: 'Password' },
  { description: 'aria-invalid, on a text input', key: 'invalid', label: 'Invalid' },
];

const SIZE_ROWS = [
  {
    description: 'Matches the Button of the same size',
    key: 'with-button',
    label: 'With button',
  },
];

function InputMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const isInvalid = row.key === 'invalid';

  return (
    <Input
      aria-invalid={isInvalid || undefined}
      aria-label={`${row.label} ${column.label}`}
      className={STATE_CLASS_NAMES[column.key]}
      defaultValue={
        ['filled', 'focus', 'hover'].includes(column.key)
          ? row.key === 'email'
            ? 'hello@pickle.dev'
            : 'Pickle UI'
          : undefined
      }
      disabled={column.key === 'disabled'}
      placeholder={isInvalid ? 'Check this value' : row.label}
      type={isInvalid ? 'text' : row.key}
    />
  );
}

const SIZE_COLUMNS = [
  { key: 'sm', label: 'Small' },
  { key: 'md', label: 'Medium' },
  { key: 'lg', label: 'Large' },
];

function InputSizeCell({ column }: ComponentMatrixCellProps) {
  const size = column.key as 'lg' | 'md' | 'sm';

  return (
    <XStack className="w-full gap-2">
      <Input aria-label={`${column.label} email`} placeholder="Email" size={size} />
      <Button size={size} variant="outline">
        Subscribe
      </Button>
    </XStack>
  );
}

/** Outside a `Form.Field`, name the input with `aria-label` or a `label` of your own. */
export const Default: StoryDefinition = {
  args: { 'aria-label': 'Full name', placeholder: 'Ada Lovelace' },
};

/** The field takes the `name` and labels the input, which shows its error. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { email: '' },
      resolver: zodResolver(z.object({ email: z.email('Enter a valid email address.') })),
    });

    return (
      <Form className="max-w-sm" form={form} onSubmit={() => form.reset()}>
        <Form.Field
          description="We'll send a confirmation link to this address."
          label="Email"
          name="email"
        >
          <Form.Input autoComplete="email" inputMode="email" />
        </Form.Field>
        <Form.Button type="submit">Subscribe</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Input">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={InputMatrixCell}
          cellWidth="9rem"
          columns={STATE_COLUMNS}
          rows={TYPE_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix
          Cell={InputSizeCell}
          cellWidth="18rem"
          columns={SIZE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
