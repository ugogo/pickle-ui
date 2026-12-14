import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Checkbox } from './Checkbox';
import { Form, type FormFieldProps } from './Form';

const meta = {
  component: Form.Field,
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

export const Default: StoryDefinition = {
  render: () => {
    const form = useForm({ defaultValues: { username: 'ada' } });

    return (
      <Form className="max-w-xs" form={form} onSubmit={() => {}}>
        <Form.Field description="Shown on your profile." label="Username" name="username">
          <Form.Input autoComplete="username" />
        </Form.Field>
      </Form>
    );
  },
};

/** The resolver's message shows under the field once the form is submitted. */
export const Validation: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { bio: '' },
      resolver: zodResolver(z.object({ bio: z.string().trim().min(1, 'Write a short bio.') })),
    });

    return (
      <Form className="max-w-xs" form={form} onSubmit={() => {}}>
        <Form.Field description="A sentence or two for your profile." label="Bio" name="bio">
          <Form.Textarea placeholder="Tell us about yourself" />
        </Form.Field>
        <Form.Button type="submit">Save</Form.Button>
      </Form>
    );
  },
};

/** `error` replaces the message React Hook Form holds, for one the server returns. */
export const ErrorState: StoryDefinition = {
  name: 'Error',
  render: () => {
    const form = useForm({ defaultValues: { username: 'ada' } });

    return (
      <Form className="max-w-xs" form={form} onSubmit={() => {}}>
        <Form.Field
          description="Shown on your profile."
          error="This username is taken."
          label="Username"
          name="username"
        >
          <Form.Input autoComplete="username" />
        </Form.Field>
      </Form>
    );
  },
};

/** A control with a `label` of its own needs none on the field. */
export const ControlLabel: StoryDefinition = {
  render: () => {
    const form = useForm({ defaultValues: { productUpdates: true } });

    return (
      <Form className="max-w-xs" form={form} onSubmit={() => {}}>
        <Form.Field description="At most one email a month." name="productUpdates">
          <Form.Switch label="Email me about new features" />
        </Form.Field>
      </Form>
    );
  },
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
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
