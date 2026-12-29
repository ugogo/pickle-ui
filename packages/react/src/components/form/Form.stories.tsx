import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Checkbox } from './Checkbox';
import { Form, type FormFieldProps } from './Form';

const meta = {
  component: Form,
  subcomponents: {
    'Form.Autocomplete': Form.Autocomplete,
    'Form.Button': Form.Button,
    'Form.Checkbox': Form.Checkbox,
    'Form.CheckboxCards': Form.CheckboxCards,
    'Form.CheckboxGroup': Form.CheckboxGroup,
    'Form.Description': Form.Description,
    'Form.Error': Form.Error,
    'Form.Field': Form.Field,
    'Form.Fieldset': Form.Fieldset,
    'Form.Input': Form.Input,
    'Form.InputGroup': Form.InputGroup,
    'Form.Label': Form.Label,
    'Form.RadioCards': Form.RadioCards,
    'Form.RadioGroup': Form.RadioGroup,
    'Form.Select': Form.Select,
    'Form.Switch': Form.Switch,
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
  { description: 'Form.CheckboxGroup', key: 'checkbox-group', label: 'Checkbox group' },
];

const FIELDS: Record<string, { label: string; value: string | string[] }> = {
  'checkbox-group': { label: 'Sections', value: ['profile'] },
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

function FieldMatrixCell({ column, row }: ComponentMatrixCellProps<typeof CASE_COLUMNS>) {
  const field = FIELDS[row.key];
  const form = useForm({ defaultValues: { value: field.value } });

  return (
    <Form className="w-full" form={form}>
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
      productUpdates: z.boolean(),
      role: z.enum(['designer', 'engineer', 'manager']),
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
        productUpdates: true,
        role: 'designer',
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
          <Form.Input autoComplete="email" inputMode="email" />
        </Form.Field>

        <Form.Field label="Username" name="username">
          <Form.Input autoComplete="username" />
        </Form.Field>

        <Form.Field description="At least 8 characters." label="Password" name="password">
          <Form.Input autoComplete="new-password" type="password" />
        </Form.Field>

        <Form.Fieldset
          error={errors.firstName?.message ?? errors.lastName?.message}
          legend="Full name"
        >
          <Form.InputGroup>
            <Form.InputGroup.Input aria-label="First name" name="firstName" placeholder="First" />
            <Form.InputGroup.Input
              aria-label="Last name"
              className="border-s"
              name="lastName"
              placeholder="Last"
            />
          </Form.InputGroup>
        </Form.Fieldset>

        <Form.Field label="Role" name="role">
          <Form.Select>
            <Form.Select.Trigger>
              <Form.Select.Value placeholder="Select a role" />
            </Form.Select.Trigger>
            <Form.Select.Content>
              <Form.Select.Item value="designer">Designer</Form.Select.Item>
              <Form.Select.Item value="engineer">Engineer</Form.Select.Item>
              <Form.Select.Item value="manager">Manager</Form.Select.Item>
            </Form.Select.Content>
          </Form.Select>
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

        <Form.Field name="productUpdates">
          <Form.Switch label="Email me about new features and releases" />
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

        <Form.Button type="submit">Create account</Form.Button>
      </Form>
    );
  },
};

/** `Form.CheckboxGroup` holds one array. `Form.Fieldset` groups several fields under a legend. */
export const Fieldsets: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: {
        billingEmail: 'ada@example.com',
        email: '',
        list: ['eggs'],
        pantry: { butter: false, eggs: true, flour: false },
        phone: '',
      },
    });

    const groceries = [
      { label: 'Flour', value: 'flour' },
      { label: 'Eggs', value: 'eggs' },
      { label: 'Butter', value: 'butter' },
    ];

    return (
      <Form className="max-w-md" form={form} onSubmit={() => {}}>
        <Form.Field description="One value, an array." label="Grocery list" name="list">
          <Form.CheckboxGroup allValues={groceries.map((item) => item.value)}>
            <Checkbox label="Everything" parent />
            {groceries.map((item) => (
              <Checkbox className="ms-6" key={item.value} label={item.label} value={item.value} />
            ))}
          </Form.CheckboxGroup>
        </Form.Field>

        <Form.Fieldset description="One field per value." legend="Contact">
          <Form.Field label="Email" name="email">
            <Form.Input inputMode="email" />
          </Form.Field>
          <Form.Field label="Phone" name="phone">
            <Form.Input inputMode="tel" />
          </Form.Field>
        </Form.Fieldset>

        <Form.Fieldset description="Controls with their own label need no field." legend="Pantry">
          {groceries.map((item) => (
            <Form.Checkbox key={item.value} label={item.label} name={`pantry.${item.value}`} />
          ))}
        </Form.Fieldset>

        <Form.Fieldset description="Only the owner can edit it." disabled legend="Billing">
          <Form.Field label="Email" name="billingEmail">
            <Form.Input inputMode="email" />
          </Form.Field>
        </Form.Fieldset>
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
          cellWidth="11rem"
          columns={CASE_COLUMNS}
          rows={CONTROL_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
