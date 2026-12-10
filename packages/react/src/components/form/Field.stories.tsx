import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Story } from '../_internal/Story';
import { Form } from './Form';

const meta = {
  component: Form.Field,
  parameters: {
    layout: 'fullscreen',
  },
  title: 'components/form/Field',
} satisfies Meta<typeof Form.Field>;

export default meta;

type StoryDefinition = StoryObj;

function TextFieldsForm() {
  const form = useForm({ defaultValues: { displayName: '', handle: 'ada', username: 'ada' } });

  return (
    <Form form={form}>
      <Form.Field label="Display name" name="displayName">
        <Form.Input placeholder="Ada Lovelace" />
      </Form.Field>
      <Form.Field
        description="Letters, numbers and dashes. Shown in your profile URL."
        label="Username"
        name="username"
      >
        <Form.Input autoComplete="username" />
      </Form.Field>
      <Form.Field error="This handle is already taken." label="Handle" name="handle">
        <Form.Input />
      </Form.Field>
    </Form>
  );
}

const requiredSchema = z.object({
  email: z.string().trim().min(1, 'Enter your email.'),
});

function RequiredFieldForm() {
  const form = useForm({ defaultValues: { email: '' }, resolver: zodResolver(requiredSchema) });

  return (
    <Form form={form} onSubmit={() => form.clearErrors()}>
      <Form.Field
        description="Submit it empty to see the error replace the description."
        label="Email"
        name="email"
      >
        <Form.Input autoComplete="email" inputMode="email" required />
      </Form.Field>
      <Form.Button type="submit">Submit</Form.Button>
    </Form>
  );
}

const courses = [
  { label: 'Starter', value: 'starter' },
  { label: 'Main course', value: 'main' },
  { label: 'Dessert', value: 'dessert' },
] as const;

function ControlsForm() {
  const form = useForm({
    defaultValues: { course: 'main', notes: '', reminders: true, servings: 'four' },
  });

  return (
    <Form form={form}>
      <Form.Field description="A sentence or two." label="Notes" name="notes">
        <Form.Textarea placeholder="Ingredients, timing…" />
      </Form.Field>
      <Form.Field label="Course" name="course">
        <Form.Select>
          <Form.Select.Trigger className="w-full">
            <Form.Select.Value placeholder="Select a course" />
          </Form.Select.Trigger>
          <Form.Select.Content>
            {courses.map((course) => (
              <Form.Select.Item key={course.value} value={course.value}>
                {course.label}
              </Form.Select.Item>
            ))}
          </Form.Select.Content>
        </Form.Select>
      </Form.Field>
      <Form.Field label="Servings" name="servings">
        <Form.RadioGroup>
          <Form.RadioGroup.Item label="Two" value="two" />
          <Form.RadioGroup.Item label="Four" value="four" />
          <Form.RadioGroup.Item label="Six" value="six" />
        </Form.RadioGroup>
      </Form.Field>
      <Form.Field description="The day before, at 6 pm." name="reminders">
        <Form.Switch label="Remind me to shop" />
      </Form.Field>
    </Form>
  );
}

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-lg" title="Field">
      <Story.Section title="Label, description and error">
        <TextFieldsForm />
      </Story.Section>
      <Story.Section title="Required">
        <RequiredFieldForm />
      </Story.Section>
      <Story.Section title="Controls">
        <ControlsForm />
      </Story.Section>
    </Story.Layout>
  ),
};
