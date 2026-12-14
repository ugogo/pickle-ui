import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Checkbox } from './Checkbox';
import { Form } from './Form';

const meta = {
  args: {},
  component: Form,
  title: 'components/Form/examples',
} satisfies Meta<typeof Form>;

export default meta;

type StoryDefinition = StoryObj;

export const SignUp: StoryDefinition = {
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

    return (
      <Form className="max-w-md" form={form} onSubmit={() => form.clearErrors()}>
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

        <Form.Fieldset legend="Full name">
          <Form.InputGroup>
            <Form.InputGroup.Input aria-label="First name" name="firstName" placeholder="First" />
            <Form.InputGroup.Input aria-label="Last name" name="lastName" placeholder="Last" />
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
            <Form.Autocomplete.Input autoComplete="off" />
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

export const Groups: StoryDefinition = {
  render: () => {
    const form = useForm<{ email: string; list: string[]; pantry: string[]; phone: string }>({
      defaultValues: { email: '', list: ['eggs'], pantry: [], phone: '' },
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

        <Form.Fieldset
          description="Controls with their own label need no field."
          error="Pick at least one."
          legend="Pantry"
          name="pantry"
        >
          {groceries.map((item) => (
            <Checkbox key={item.value} label={item.label} />
          ))}
        </Form.Fieldset>

        <Form.Fieldset disabled legend="Disabled">
          <Form.Field label="Email" name="email">
            <Form.Input inputMode="email" />
          </Form.Field>
        </Form.Fieldset>
      </Form>
    );
  },
};
