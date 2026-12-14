import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Button } from '../Button';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { XStack } from '../XStack';
import { YStack } from '../YStack';
import { Form } from './Form';
import { Input } from './Input';

const meta = {
  component: Input,
  title: 'components/Form/Input',
} satisfies Meta<typeof Input>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

// No focus column: React Native can't force a focus state. Tap a field.
const STATE_COLUMNS = [
  { key: 'empty', label: 'Empty' },
  { key: 'filled', label: 'Filled' },
  { key: 'disabled', label: 'Disabled' },
  { key: 'invalid', label: 'Invalid' },
];

const TYPE_ROWS = [
  { description: 'General text input', key: 'text', label: 'Text' },
  { description: 'Keyboard for email', key: 'email', label: 'Email' },
  { description: 'Masked text entry', key: 'password', label: 'Password' },
];

function InputMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const isInvalid = column.key === 'invalid';

  return (
    <Input
      accessibilityLabel={`${row.label} ${column.label}`}
      defaultValue={
        column.key === 'filled'
          ? row.key === 'email'
            ? 'hello@pickle.dev'
            : 'Pickle UI'
          : undefined
      }
      disabled={column.key === 'disabled'}
      invalid={isInvalid}
      keyboardType={row.key === 'email' ? 'email-address' : 'default'}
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
    accessibilityLabel: 'Email',
    inputMode: 'email',
    placeholder: 'ada@example.com',
  },
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [name, setName] = React.useState('Weekend groceries');

    return (
      <YStack className="max-w-sm" gap={2}>
        <Input accessibilityLabel="List name" onChangeText={setName} value={name} />
        <Text tone="muted">Saved as: {name.trim() || 'Untitled list'}</Text>
      </YStack>
    );
  },
};

/** An `Input` and a `Button` of the same `size` share a height. */
export const WithButton: StoryDefinition = {
  render: () => (
    <XStack className="max-w-sm" gap={2}>
      <Input accessibilityLabel="Email" className="flex-1" inputMode="email" placeholder="Email" />
      <Button variant="outline">Subscribe</Button>
    </XStack>
  ),
};

export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { email: '' },
      resolver: zodResolver(z.object({ email: z.email('Enter a valid email address.') })),
    });
    const [email, setEmail] = React.useState('');

    return (
      <Form className="max-w-md" form={form} onSubmit={(values) => setEmail(values.email)}>
        <Form.Field
          description="We'll send a confirmation link to this address."
          label="Email"
          name="email"
        >
          <Form.Input autoCapitalize="none" autoComplete="email" inputMode="email" />
        </Form.Field>
        <Form.Button>Subscribe</Form.Button>
        {email ? <Text tone="muted">Confirmation sent to {email}.</Text> : null}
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
