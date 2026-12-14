import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Text } from '../Text';
import { Form } from './Form';

const meta = {
  component: Form,
  title: 'components/Form/examples',
} satisfies Meta<typeof Form>;

export default meta;

type StoryDefinition = StoryObj;

export const SignUp: StoryDefinition = {
  render: () => {
    const schema = z.object({
      bio: z.string().max(160, 'Keep it under 160 characters.'),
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

        <Form.Field label="Username" name="username">
          <Form.InputGroup>
            <Form.InputGroup.Addon>@</Form.InputGroup.Addon>
            <Form.InputGroup.Input autoCapitalize="none" autoComplete="username" />
          </Form.InputGroup>
        </Form.Field>

        <Form.Field description="At least 8 characters." label="Password" name="password">
          <Form.Input autoComplete="new-password" secureTextEntry />
        </Form.Field>

        <Form.Field label="Full name">
          <Form.InputGroup>
            <Form.InputGroup.Input
              accessibilityLabel="First name"
              name="firstName"
              placeholder="First"
            />
            <Form.InputGroup.Input
              accessibilityLabel="Last name"
              name="lastName"
              placeholder="Last"
            />
          </Form.InputGroup>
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

        <Form.Button>Create account</Form.Button>

        {email ? <Text tone="muted">Account created for {email}.</Text> : null}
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
        <Form.Button loading={form.formState.isSubmitting}>Create</Form.Button>
        <Text tone="muted">Submits sent: {submits}</Text>
      </Form>
    );
  },
};
