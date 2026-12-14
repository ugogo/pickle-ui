import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Form } from './Form';
import { Textarea, type TextareaProps } from './Textarea';

const meta = {
  component: Textarea,
  title: 'components/Form/Textarea',
} satisfies Meta<typeof Textarea>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS = [
  { key: 'empty', label: 'Empty' },
  { key: 'filled', label: 'Filled' },
  { key: 'focus', label: 'Focus' },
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
      aria-invalid={isInvalid || undefined}
      aria-label={`${row.label} ${column.label}`}
      className={column.key === 'focus' ? 'pseudo-focus-visible' : undefined}
      defaultValue={
        column.key === 'filled' || column.key === 'focus'
          ? 'Pickle UI grows this field with its content, line after line.'
          : undefined
      }
      disabled={column.key === 'disabled'}
      placeholder={isInvalid ? 'Tell us a bit more' : 'Write a message'}
      size={row.key as NonNullable<TextareaProps['size']>}
    />
  );
}

/** Grows with its content from three lines, and takes the width of its container. */
export const Default: StoryDefinition = {
  args: { 'aria-label': 'Message', placeholder: 'Write a message' },
};

/** A `min-h-*` class sets the starting height: the textarea ignores `rows`. */
export const MinHeight: StoryDefinition = {
  render: () => (
    <Textarea
      aria-label="Release notes"
      className="min-h-40 max-w-sm"
      placeholder="What changed in this version?"
    />
  ),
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Textarea">
      <Story.Section title="Sizes and states">
        <Story.Matrix
          Cell={TextareaMatrixCell}
          cellWidth="16rem"
          columns={STATE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
