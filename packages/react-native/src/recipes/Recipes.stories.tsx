import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Card } from '../components/Card';
import { Form } from '../components/form/Form';
import { Text } from '../components/Text';

/** Several components working together. Each example is one component of your app. */
const meta = {
  title: 'Recipes',
} satisfies Meta;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

/**
 * A `Form` inside `Card.Content`, its button in `Card.Footer`: `Form.Button` submits the form
 * it sits in, so the footer goes inside the form too.
 */
export const FormInCard: StoryDefinition = {
  render: function SignIn() {
    const [signedIn, setSignedIn] = React.useState('');
    const form = useForm({
      defaultValues: { email: '', remember: true },
      resolver: zodResolver(
        z.object({ email: z.email('Enter a valid email address.'), remember: z.boolean() }),
      ),
    });

    return (
      <Card className="max-w-sm">
        <Form className="gap-4" form={form} onSubmit={(values) => setSignedIn(values.email)}>
          <Card.Header>
            <Card.Title>Sign in</Card.Title>
            <Card.Description>We'll email you a link.</Card.Description>
          </Card.Header>
          <Card.Content className="gap-4">
            <Form.Field label="Email" name="email">
              <Form.Input autoCapitalize="none" autoComplete="email" inputMode="email" />
            </Form.Field>
            <Form.Field name="remember">
              <Form.Checkbox label="Keep me signed in" />
            </Form.Field>
            {signedIn ? <Text tone="muted">Link sent to {signedIn}.</Text> : null}
          </Card.Content>
          <Card.Footer>
            <Form.Button>Send link</Form.Button>
          </Card.Footer>
        </Form>
      </Card>
    );
  },
};
