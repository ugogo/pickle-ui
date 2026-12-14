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
  title: 'components/Form/Input',
} satisfies Meta<typeof Input>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS = [
  { key: 'empty', label: 'Empty' },
  { key: 'filled', label: 'Filled' },
  { key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' },
  { key: 'invalid', label: 'Invalid' },
];

const TYPE_ROWS = [
  { description: 'General text input', key: 'text', label: 'Text' },
  { description: 'Keyboard hint for email', key: 'email', label: 'Email' },
  { description: 'Masked text entry', key: 'password', label: 'Password' },
];

function InputMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const isInvalid = column.key === 'invalid';

  return (
    <Input
      aria-invalid={isInvalid || undefined}
      aria-label={`${row.label} ${column.label}`}
      className={column.key === 'focus' ? 'pseudo-focus-visible' : undefined}
      defaultValue={
        column.key === 'filled' || column.key === 'focus'
          ? row.key === 'email'
            ? 'hello@pickle.dev'
            : 'Pickle UI'
          : undefined
      }
      disabled={column.key === 'disabled'}
      placeholder={isInvalid ? 'Check this value' : row.label}
      type={row.key}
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

/** An input and a button of the same `size` have the same height. */
export const WithButton: StoryDefinition = {
  render: () => (
    <XStack className="max-w-sm gap-2">
      <Input aria-label="Email" inputMode="email" placeholder="ada@example.com" />
      <Button variant="outline">Subscribe</Button>
    </XStack>
  ),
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Input">
      <Story.Section title="Types and states">
        <Story.Matrix
          Cell={InputMatrixCell}
          cellWidth="16rem"
          columns={STATE_COLUMNS}
          rows={TYPE_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix
          Cell={InputSizeCell}
          cellWidth="20rem"
          columns={SIZE_COLUMNS}
          rows={[
            {
              description: 'Matches the Button of the same size',
              key: 'with-button',
              label: 'With button',
            },
          ]}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
