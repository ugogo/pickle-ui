import type { Meta, StoryObj } from '@storybook/react-vite';

import { useForm } from 'react-hook-form';

import { type ComponentMatrixCellProps, Story } from '../_internal/Story';
import { Form, type FormFieldProps } from './Form';

const meta = {
  component: Form.Field,
  parameters: {
    layout: 'fullscreen',
  },
  title: 'components/form/Field',
} satisfies Meta<typeof Form.Field>;

export default meta;
type StoryDefinition = StoryObj;

const CASE_COLUMNS: {
  description: string;
  key: string;
  label: string;
  props: Partial<FormFieldProps>;
}[] = [
  { description: 'Label and control', key: 'default', label: 'Default', props: {} },
  {
    description: 'Help text under the control',
    key: 'description',
    label: 'Description',
    props: { description: 'Shown in your profile URL.' },
  },
  {
    description: 'Replaces the description',
    key: 'error',
    label: 'Error',
    props: { description: 'Shown in your profile URL.', error: 'This username is taken.' },
  },
];

const CONTROL_ROWS = [{ description: 'Form.Input', key: 'input', label: 'Input' }];

const CASE_PROPS = Object.fromEntries(
  CASE_COLUMNS.map((column) => [column.key, column.props]),
) as Record<string, Partial<FormFieldProps>>;

function FieldMatrixCell({ column }: ComponentMatrixCellProps) {
  const form = useForm({ defaultValues: { username: 'ada' } });

  return (
    <Form className="w-full" form={form}>
      <Form.Field label="Username" name="username" {...CASE_PROPS[column.key]}>
        <Form.Input />
      </Form.Field>
    </Form>
  );
}

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-5xl" title="Field">
      <Story.Section title="Cases">
        <Story.Matrix
          Cell={FieldMatrixCell}
          cellClassName="justify-stretch"
          cellWidth="16rem"
          columns={CASE_COLUMNS}
          rows={CONTROL_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
