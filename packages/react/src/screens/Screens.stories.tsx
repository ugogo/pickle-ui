import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconDots, IconPlus, IconSearch } from '@tabler/icons-react';
import { useForm } from 'react-hook-form';

import { Story } from '../components/_internal/Story';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Dialog } from '../components/Dialog';
import { Form } from '../components/form/Form';
import { InputGroup } from '../components/form/InputGroup';
import { Menu } from '../components/Menu';
import { Tabs } from '../components/Tabs';
import { Text } from '../components/Text';
import { XStack } from '../components/XStack';
import { YStack } from '../components/YStack';

// App screens built only from the library's components, to judge sizes on a real layout.
const meta = {
  parameters: { layout: 'fullscreen' },
  title: 'screens',
} satisfies Meta;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

function SignInScreen() {
  const form = useForm({ defaultValues: { email: '', password: '', staySignedIn: true } });

  return (
    <Story.Layout className="max-w-sm" title="Sign in">
      <Card>
        <Card.Header>
          <Card.Title>Welcome back</Card.Title>
          <Card.Description>Enter your details to continue.</Card.Description>
        </Card.Header>
        <Card.Content>
          <Form form={form} onSubmit={() => undefined}>
            <Form.Field label="Email" name="email">
              <Form.Input autoComplete="email" placeholder="ada@example.com" type="email" />
            </Form.Field>
            <Form.Field label="Password" name="password">
              <Form.Input autoComplete="current-password" type="password" />
            </Form.Field>
            <Form.Field name="staySignedIn">
              <Form.Switch label="Stay signed in" />
            </Form.Field>
            <XStack align="center" justify="between">
              <Button size="sm" variant="link">
                Forgot password?
              </Button>
              <Form.Button type="submit">Sign in</Form.Button>
            </XStack>
          </Form>
        </Card.Content>
      </Card>
    </Story.Layout>
  );
}

export const SignIn: StoryDefinition = { render: () => <SignInScreen /> };

const MEMBERS = [
  { email: 'ada@example.com', initials: 'AL', name: 'Ada Lovelace', role: 'Owner' },
  { email: 'grace@example.com', initials: 'GH', name: 'Grace Hopper', role: 'Member' },
  { email: 'alan@example.com', initials: 'AT', name: 'Alan Turing', role: 'Member' },
  { email: 'katherine@example.com', initials: 'KJ', name: 'Katherine Johnson', role: 'Invited' },
];

export const Members: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-2xl" title="Members">
      <YStack gap={6}>
        <XStack gap={2}>
          <InputGroup>
            <InputGroup.Addon>
              <IconSearch aria-hidden size={16} />
            </InputGroup.Addon>
            <InputGroup.Input aria-label="Search members" placeholder="Search…" type="search" />
          </InputGroup>
          <Button>
            <IconPlus aria-hidden /> Invite
          </Button>
        </XStack>
        <Card>
          <Card.Content>
            <YStack gap={4} separator>
              {MEMBERS.map((member) => (
                <XStack align="center" gap={3} justify="between" key={member.email}>
                  <XStack align="center" gap={3}>
                    <Avatar>
                      <Avatar.Fallback>{member.initials}</Avatar.Fallback>
                    </Avatar>
                    <YStack align="start" gap={1}>
                      <Text weight="bold">{member.name}</Text>
                      <Text tone="muted" variant="small">
                        {member.email}
                      </Text>
                      <Badge variant={member.role === 'Invited' ? 'pending' : 'secondary'}>
                        {member.role}
                      </Badge>
                    </YStack>
                  </XStack>
                  <Menu>
                    <Menu.Trigger
                      render={
                        <Button
                          aria-label={`Actions for ${member.name}`}
                          size="icon"
                          variant="ghost"
                        />
                      }
                    >
                      <IconDots />
                    </Menu.Trigger>
                    <Menu.Content align="end">
                      <Menu.Item>Change role</Menu.Item>
                      <Menu.Item>Resend invite</Menu.Item>
                      <Menu.Separator />
                      <Menu.Item variant="destructive">Remove</Menu.Item>
                    </Menu.Content>
                  </Menu>
                </XStack>
              ))}
            </YStack>
          </Card.Content>
        </Card>
      </YStack>
    </Story.Layout>
  ),
};

function SettingsScreen() {
  const form = useForm({
    defaultValues: {
      bio: 'Writes programs for the Analytical Engine.',
      householdJoins: true,
      name: 'Ada Lovelace',
      productNews: false,
      weeklySummary: true,
    },
  });

  return (
    <Story.Layout className="max-w-2xl" title="Settings">
      <Tabs defaultValue="Notifications" render={<YStack gap={6} />}>
        <Tabs.List aria-label="Settings">
          {['Profile', 'Notifications', 'Billing'].map((section) => (
            <Tabs.Tab key={section} value={section}>
              {section}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <Tabs.Panel value="Profile">
          <Form form={form} onSubmit={() => undefined}>
            <Form.Field label="Name" name="name">
              <Form.Input />
            </Form.Field>
            <Form.Field description="Shown on your public profile." label="Bio" name="bio">
              <Form.Textarea />
            </Form.Field>
            <Form.Button type="submit">Save</Form.Button>
          </Form>
        </Tabs.Panel>
        <Tabs.Panel value="Notifications">
          <Card>
            <Card.Header>
              <Card.Title>Email</Card.Title>
              <Card.Description>Choose what we send to ada@example.com.</Card.Description>
            </Card.Header>
            <Card.Content>
              <Form form={form}>
                <Form.Field name="weeklySummary">
                  <Form.Switch label="Weekly summary" />
                </Form.Field>
                <Form.Field name="householdJoins">
                  <Form.Switch label="Someone joins the household" />
                </Form.Field>
                <Form.Field name="productNews">
                  <Form.Switch label="Product news" />
                </Form.Field>
              </Form>
            </Card.Content>
          </Card>
        </Tabs.Panel>
        <Tabs.Panel value="Billing">
          <Text tone="muted">You are on the free plan.</Text>
        </Tabs.Panel>
      </Tabs>
    </Story.Layout>
  );
}

export const Settings: StoryDefinition = { render: () => <SettingsScreen /> };

const COURSES = ['Starter', 'Main course', 'Side', 'Dessert', 'Drink'];

function NewMealScreen() {
  const form = useForm({
    defaultValues: { course: 'Main course', name: 'Lentil soup', notes: '' },
  });

  return (
    <Story.Layout className="max-w-2xl" title="Meals">
      <Text tone="muted">Open the dialog to see a form in an overlay.</Text>
      <Dialog defaultOpen>
        <Dialog.Trigger render={<Button />}>New meal</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>New meal</Dialog.Title>
            <Dialog.Description>Add a meal to this week's plan.</Dialog.Description>
          </Dialog.Header>
          <Form form={form} id="new-meal" onSubmit={() => undefined}>
            <Form.Field label="Name" name="name">
              <Form.Input />
            </Form.Field>
            <Form.Field label="Course" name="course">
              <Form.Combobox items={COURSES}>
                <Form.Combobox.Input placeholder="Search courses…" />
                <Form.Combobox.Content>
                  <Form.Combobox.Empty>No course found.</Form.Combobox.Empty>
                  <Form.Combobox.List>
                    {(course: string) => (
                      <Form.Combobox.Item key={course} value={course}>
                        {course}
                      </Form.Combobox.Item>
                    )}
                  </Form.Combobox.List>
                </Form.Combobox.Content>
              </Form.Combobox>
            </Form.Field>
            <Form.Field label="Notes" name="notes">
              <Form.Textarea placeholder="Ingredients, timing…" />
            </Form.Field>
          </Form>
          <Dialog.Footer>
            <Dialog.Close render={<Button variant="outline" />}>Cancel</Dialog.Close>
            <Button form="new-meal" type="submit">
              Add meal
            </Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
    </Story.Layout>
  );
}

export const NewMeal: StoryDefinition = { render: () => <NewMealScreen /> };
