import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { YStack } from '../layout/YStack';
import { Text } from '../Text';
import { Form } from './Form';
import { Textarea, type TextareaProps } from './Textarea';

const meta = {
  component: Textarea,
  title: 'components/Form/Textarea',
} satisfies Meta<typeof Textarea>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

// No focus column: React Native can't force a focus state. Tap a field.
const STATE_COLUMNS = [
  { key: 'empty', label: 'Empty' },
  { key: 'filled', label: 'Filled' },
  { key: 'disabled', label: 'Disabled' },
  { key: 'invalid', label: 'Invalid' },
];

const SIZE_ROWS = [
  { key: 'sm', label: 'Small' },
  { key: 'md', label: 'Medium' },
  { key: 'lg', label: 'Large' },
];

function TextareaMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const isInvalid = column.key === 'invalid';

  return (
    <Textarea
      accessibilityLabel={`${row.label} ${column.label}`}
      defaultValue={
        column.key === 'filled'
          ? 'Pickle UI grows this field with its content, line after line.'
          : undefined
      }
      disabled={column.key === 'disabled'}
      invalid={isInvalid}
      placeholder={isInvalid ? 'Tell us a bit more' : 'Write a message'}
      size={row.key as NonNullable<TextareaProps['size']>}
    />
  );
}

/** Outside a `Form.Field`, an `accessibilityLabel` names the field. */
export const Default: StoryDefinition = {
  args: {
    accessibilityLabel: 'Message',
    placeholder: 'Write a message',
  },
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [bio, setBio] = React.useState('');

    return (
      <YStack className="max-w-sm" gap={2}>
        <Textarea
          accessibilityLabel="Bio"
          onChangeText={setBio}
          placeholder="Tell us about yourself"
          value={bio}
        />
        <Text tone="muted">{bio.length} of 160 characters</Text>
      </YStack>
    );
  },
};

export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { bio: '' },
      resolver: zodResolver(
        z.object({
          bio: z
            .string()
            .trim()
            .min(1, 'Write a short bio.')
            .max(160, 'Keep it under 160 characters.'),
        }),
      ),
    });
    const [saved, setSaved] = React.useState(false);

    return (
      <Form className="max-w-md" form={form} onSubmit={() => setSaved(true)}>
        <Form.Field description="A sentence or two for your public profile." label="Bio" name="bio">
          <Form.Textarea placeholder="Tell us about yourself" />
        </Form.Field>
        <Form.Button>Save bio</Form.Button>
        {saved ? <Text tone="muted">Bio saved.</Text> : null}
      </Form>
    );
  },
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Textarea">
      <Story.Section title="Sizes and states">
        <Story.Matrix
          Cell={TextareaMatrixCell}
          cellClassName="items-stretch"
          columns={STATE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
