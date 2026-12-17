import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Form } from './Form';
import { Textarea, type TextareaProps } from './Textarea';

const meta = {
  component: Textarea,
  title: 'Forms/Textarea',
} satisfies Meta<typeof Textarea>;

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

const SIZE_ROWS = [
  { key: 'sm', label: 'Small' },
  { key: 'md', label: 'Medium' },
  { key: 'lg', label: 'Large' },
  { description: 'aria-invalid, at the default size', key: 'invalid', label: 'Invalid' },
];

function TextareaMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const isInvalid = row.key === 'invalid';

  return (
    <Textarea
      aria-invalid={isInvalid || undefined}
      aria-label={`${row.label} ${column.label}`}
      className={STATE_CLASS_NAMES[column.key]}
      defaultValue={
        ['filled', 'focus', 'hover'].includes(column.key)
          ? 'Pickle UI grows this field with its content, line after line.'
          : undefined
      }
      disabled={column.key === 'disabled'}
      placeholder={isInvalid ? 'Tell us a bit more' : 'Write a message'}
      size={isInvalid ? 'md' : (row.key as NonNullable<TextareaProps['size']>)}
    />
  );
}

/** Grows with its content from three lines, and takes the width of its container. */
export const Default: StoryDefinition = {
  args: { 'aria-label': 'Message', placeholder: 'Write a message' },
};

export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { bio: '' },
      resolver: zodResolver(
        z.object({
          bio: z.string().trim().min(1, 'Tell us about yourself.').max(160, 'Keep it under 160.'),
        }),
      ),
    });

    return (
      <Form className="max-w-sm" form={form} onSubmit={() => form.reset()}>
        <Form.Field description="A sentence or two for your public profile." label="Bio" name="bio">
          <Form.Textarea placeholder="Tell us about yourself" />
        </Form.Field>
        <Form.Button type="submit">Save profile</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Textarea">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={TextareaMatrixCell}
          cellWidth="9rem"
          columns={STATE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
