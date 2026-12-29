import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Form, type FormFieldProps } from './Form';

const meta = {
  component: Form,
  subcomponents: {
    'Form.Button': Form.Button,
    'Form.Checkbox': Form.Checkbox,
    'Form.CheckboxCards': Form.CheckboxCards,
    'Form.Description': Form.Description,
    'Form.Error': Form.Error,
    'Form.Field': Form.Field,
    'Form.Input': Form.Input,
    'Form.InputGroup': Form.InputGroup,
    'Form.Label': Form.Label,
    'Form.RadioCards': Form.RadioCards,
    'Form.RadioGroup': Form.RadioGroup,
    'Form.Textarea': Form.Textarea,
  },
  title: 'Forms/Form',
} satisfies Meta<typeof Form>;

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
    description: 'error, under the description, which stays',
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
];

const FIELDS: Record<string, { label: string; value: string }> = {
  input: { label: 'Username', value: 'ada' },
  'radio-group': { label: 'Visibility', value: 'public' },
  textarea: { label: 'Bio', value: 'Mathematician.' },
};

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

  return <Form.Input />;
}

function FieldMatrixCell({ column, row }: ComponentMatrixCellProps<typeof CASE_COLUMNS>) {
  const field = FIELDS[row.key];
  const form = useForm({ defaultValues: { value: field.value } });

  return (
    <Form form={form}>
      <Form.Field label={field.label} name="value" {...column.props}>
        <FieldControl control={row.key} />
      </Form.Field>
    </Form>
  );
}

/**
 * `Form` takes what `useForm` returns, and its `resolver` holds the rules. Each `Form.Field`
 * takes the `name` of a value: it labels the control, then shows the rule's message under
 * it once the form is submitted. Submit it empty to see every message.
 */
export const Default: StoryDefinition = {
  render: () => {
    const schema = z.object({
      bio: z.string().max(160, 'Keep it under 160 characters.'),
      city: z.string().trim().min(1, 'Enter your city.'),
      email: z.email('Enter a valid email address.'),
      firstName: z.string().trim().min(1, 'Enter your first name.'),
      lastName: z.string().trim().min(1, 'Enter your last name.'),
      notificationChannel: z.enum(['email', 'sms']),
      password: z.string().min(8, 'Use at least 8 characters.'),
      terms: z.boolean().refine(Boolean, 'Accept the terms to continue.'),
      username: z.string().trim().min(1, 'Enter a username.'),
    });
    const form = useForm<z.infer<typeof schema>>({
      defaultValues: {
        bio: '',
        city: '',
        email: '',
        firstName: '',
        lastName: '',
        notificationChannel: 'email',
        password: '',
        terms: false,
        username: '',
      },
      resolver: zodResolver(schema),
    });
    const { errors } = form.formState;

    return (
      <Form className="max-w-md" form={form} onSubmit={(values) => form.reset(values)}>
        <Form.Field
          description="We'll send a confirmation link to this address."
          label="Email"
          name="email"
        >
          <Form.Input autoCapitalize="none" autoComplete="email" inputMode="email" />
        </Form.Field>

        <Form.Field label="Username" name="username">
          <Form.Input autoCapitalize="none" autoComplete="username" />
        </Form.Field>

        <Form.Field description="At least 8 characters." label="Password" name="password">
          <Form.Input autoComplete="new-password" secureTextEntry />
        </Form.Field>

        <Form.Field error={errors.firstName?.message ?? errors.lastName?.message} label="Full name">
          <Form.InputGroup>
            <Form.InputGroup.Input
              accessibilityLabel="First name"
              name="firstName"
              placeholder="First"
            />
            <Form.InputGroup.Input
              accessibilityLabel="Last name"
              className="border-s"
              name="lastName"
              placeholder="Last"
            />
          </Form.InputGroup>
        </Form.Field>

        <Form.Field description="Pick a suggestion or type any city." label="City" name="city">
          <Form.Autocomplete items={['Amsterdam', 'Berlin', 'Lisbon', 'London', 'Paris', 'Rome']}>
            <Form.Autocomplete.Input />
            <Form.Autocomplete.Content>
              <Form.Autocomplete.List>
                {(city: string) => (
                  <Form.Autocomplete.Item key={city} value={city}>
                    {city}
                  </Form.Autocomplete.Item>
                )}
              </Form.Autocomplete.List>
            </Form.Autocomplete.Content>
          </Form.Autocomplete>
        </Form.Field>

        <Form.Field description="A sentence or two for your public profile." label="Bio" name="bio">
          <Form.Textarea placeholder="Tell us about yourself" />
        </Form.Field>

        <Form.Field
          description="How should we reach you for account alerts?"
          label="Notification channel"
          name="notificationChannel"
        >
          <Form.RadioGroup>
            <Form.RadioGroup.Item label="Email" value="email" />
            <Form.RadioGroup.Item label="SMS" value="sms" />
            <Form.RadioGroup.Item disabled label="Push (coming soon)" value="push" />
          </Form.RadioGroup>
        </Form.Field>

        <Form.Field name="terms">
          <Form.Checkbox label="I agree to the terms of service and privacy policy" />
        </Form.Field>

        <Form.Button className="self-start">Create account</Form.Button>
      </Form>
    );
  },
};

/** One submit runs at a time: the return key during the two seconds sends nothing more. */
export const SlowSubmit: StoryDefinition = {
  render: () => {
    const form = useForm({ defaultValues: { name: '' } });
    const [submits, setSubmits] = React.useState(0);

    return (
      <Form
        className="max-w-md"
        form={form}
        onSubmit={async () => {
          setSubmits((count) => count + 1);
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }}
      >
        <Form.Field
          description="Press return twice: one submit is sent."
          label="List name"
          name="name"
        >
          <Form.Input />
        </Form.Field>
        <Form.Button className="self-start" loading={form.formState.isSubmitting}>
          Create
        </Form.Button>
        <Text tone="muted">Submits sent: {submits}</Text>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Form">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={FieldMatrixCell}
          cellClassName="items-stretch"
          columns={CASE_COLUMNS}
          rows={CONTROL_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
