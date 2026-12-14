import type { Meta, StoryObj } from '@storybook/react-vite';

import { useForm } from 'react-hook-form';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Checkbox } from './Checkbox';
import { Form, type FormFieldProps } from './Form';

const meta = {
  component: Form.Field,
  parameters: {
    layout: 'fullscreen',
  },
  title: 'components/Form/Field',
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
    props: { description: 'Shown on your profile.' },
  },
  {
    description: 'Under the description, which stays',
    key: 'error',
    label: 'Error',
    props: { description: 'Shown on your profile.', error: 'Fix this before you save.' },
  },
  {
    description: 'Fades the label and the control',
    key: 'disabled',
    label: 'Disabled',
    props: { description: 'Shown on your profile.', disabled: true },
  },
];

const CONTROL_ROWS = [
  { description: 'Form.Input', key: 'input', label: 'Input' },
  { description: 'Form.Textarea', key: 'textarea', label: 'Textarea' },
  { description: 'Form.RadioGroup', key: 'radio-group', label: 'Radio group' },
  { description: 'Form.CheckboxGroup', key: 'checkbox-group', label: 'Checkbox group' },
];

const FIELDS: Record<string, { label: string; value: string | string[] }> = {
  'checkbox-group': { label: 'Sections', value: ['profile'] },
  input: { label: 'Username', value: 'ada' },
  'radio-group': { label: 'Visibility', value: 'public' },
  textarea: { label: 'Bio', value: 'Mathematician.' },
};

const CASE_PROPS = Object.fromEntries(
  CASE_COLUMNS.map((column) => [column.key, column.props]),
) as Record<string, Partial<FormFieldProps>>;

function FieldControl({ control }: { control: string }) {
  if (control === 'textarea') {
    return <Form.Textarea />;
  }

  if (control === 'radio-group') {
    return (
      <Form.RadioGroup>
        <Form.RadioGroup.Item label="Public" value="public" />
        <Form.RadioGroup.Item label="Private" value="private" />
      </Form.RadioGroup>
    );
  }

  if (control === 'checkbox-group') {
    return (
      <Form.CheckboxGroup>
        <Checkbox label="Profile" value="profile" />
        <Checkbox label="Posts" value="posts" />
      </Form.CheckboxGroup>
    );
  }

  return <Form.Input />;
}

function FieldMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const field = FIELDS[row.key];
  const form = useForm({ defaultValues: { value: field.value } });

  return (
    <Form className="w-full" form={form}>
      <Form.Field label={field.label} name="value" {...CASE_PROPS[column.key]}>
        <FieldControl control={row.key} />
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
          cellWidth="11rem"
          columns={CASE_COLUMNS}
          rows={CONTROL_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
