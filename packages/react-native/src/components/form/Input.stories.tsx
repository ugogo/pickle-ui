import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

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
  { key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' },
];

const TYPE_ROWS = [
  { key: 'text', label: 'Text' },
  { key: 'password', label: 'Password' },
  { key: 'invalid', label: 'Invalid' },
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
      accessibilityLabel={`${row.label} ${column.label}`}
      className={column.key === 'focus' ? 'pseudo-focus' : undefined}
      defaultValue={['filled', 'focus'].includes(column.key) ? 'Pickle UI' : undefined}
      disabled={column.key === 'disabled'}
      invalid={isInvalid}
      placeholder={isInvalid ? 'Check this value' : row.label}
      secureTextEntry={row.key === 'password'}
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
    <XStack gap={2}>
      <Input
        accessibilityLabel={`${column.label} email`}
        className="flex-1"
        placeholder="Email"
        size={size}
      />
      <Button size={size} variant="outline">
        Subscribe
      </Button>
    </XStack>
  );
}

/** Outside a `Form.Field`, an `accessibilityLabel` names the field. */
export const Default: StoryDefinition = {
  args: {
    accessibilityLabel: 'Full name',
    placeholder: 'Ada Lovelace',
  },
};

export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { email: '' },
      resolver: zodResolver(z.object({ email: z.email('Enter a valid email address.') })),
    });

    return (
      <Form className="max-w-sm" form={form} onSubmit={(values) => form.reset(values)}>
        <Form.Field
          description="We'll send a confirmation link to this address."
          label="Email"
          name="email"
        >
          <Form.Input autoCapitalize="none" autoComplete="email" inputMode="email" />
        </Form.Field>
        <Form.Button className="self-start">Subscribe</Form.Button>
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
          cellClassName="items-stretch"
          columns={STATE_COLUMNS}
          rows={TYPE_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix
          Cell={InputSizeCell}
          cellClassName="items-stretch"
          columns={SIZE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
