import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

import { IconDots, IconPlus, IconSearch } from '@tabler/icons-react';

import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Dialog } from '../components/Dialog';
import { Combobox } from '../components/form/Combobox';
import { Input } from '../components/form/Input';
import { InputGroup } from '../components/form/InputGroup';
import { Switch } from '../components/form/Switch';
import { Textarea } from '../components/form/Textarea';
import { Menu } from '../components/Menu';
import { Separator } from '../components/Separator';
import { Tabs } from '../components/Tabs';
import { Text } from '../components/Text';

// App screens built only from the library's components, to judge sizes on a real layout.
const meta = {
  parameters: { layout: 'fullscreen' },
  title: 'screens',
} satisfies Meta;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

function Field({ children, label }: { children: ReactNode; label: string }) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

function Screen({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans">
      <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-6 sm:px-8 sm:py-12">
        <Text as="h1" variant="h2">
          {title}
        </Text>
        {children}
      </div>
    </div>
  );
}

export const SignIn: StoryDefinition = {
  render: () => (
    <div className="bg-background text-foreground flex min-h-screen items-center justify-center p-4 font-sans">
      <Card className="w-full max-w-sm">
        <Card.Header>
          <Card.Title>Sign in</Card.Title>
          <Card.Description>Welcome back. Enter your details to continue.</Card.Description>
        </Card.Header>
        <Card.Content className="grid gap-4">
          <Field label="Email">
            <Input autoComplete="email" placeholder="ada@example.com" type="email" />
          </Field>
          <Field label="Password">
            <Input autoComplete="current-password" type="password" />
          </Field>
          <Switch defaultChecked label="Stay signed in" />
        </Card.Content>
        <Card.Footer className="flex-col items-stretch gap-2">
          <Button>Sign in</Button>
          <Button variant="ghost">Forgot password?</Button>
        </Card.Footer>
      </Card>
    </div>
  ),
};

const MEMBERS = [
  { email: 'ada@example.com', initials: 'AL', name: 'Ada Lovelace', role: 'Owner' },
  { email: 'grace@example.com', initials: 'GH', name: 'Grace Hopper', role: 'Member' },
  { email: 'alan@example.com', initials: 'AT', name: 'Alan Turing', role: 'Member' },
  { email: 'katherine@example.com', initials: 'KJ', name: 'Katherine Johnson', role: 'Invited' },
];

export const Members: StoryDefinition = {
  render: () => (
    <Screen title="Members">
      <div className="flex gap-2">
        <InputGroup className="flex-1">
          <InputGroup.Addon>
            <IconSearch aria-hidden size={16} />
          </InputGroup.Addon>
          <InputGroup.Input aria-label="Search members" placeholder="Search…" type="search" />
        </InputGroup>
        <Button>
          <IconPlus aria-hidden /> Invite
        </Button>
      </div>
      <Card className="gap-0 py-0">
        {MEMBERS.map((member, index) => (
          <div key={member.email}>
            {index > 0 ? <Separator /> : null}
            <div className="flex items-center gap-3 p-4">
              <Avatar>
                <Avatar.Fallback>{member.initials}</Avatar.Fallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <Text className="truncate font-medium">{member.name}</Text>
                <Text className="truncate" tone="muted" variant="small">
                  {member.email}
                </Text>
              </div>
              <Badge variant={member.role === 'Invited' ? 'pending' : 'secondary'}>
                {member.role}
              </Badge>
              <Menu>
                <Menu.Trigger
                  render={
                    <Button aria-label={`Actions for ${member.name}`} size="icon" variant="ghost" />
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
            </div>
          </div>
        ))}
      </Card>
    </Screen>
  ),
};

export const Settings: StoryDefinition = {
  render: () => (
    <Screen title="Settings">
      <Tabs className="flex flex-col gap-6" defaultValue="Notifications">
        <Tabs.List aria-label="Settings">
          {['Profile', 'Notifications', 'Billing'].map((section) => (
            <Tabs.Tab key={section} value={section}>
              {section}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <Tabs.Panel className="grid gap-4" value="Profile">
          <Field label="Name">
            <Input defaultValue="Ada Lovelace" />
          </Field>
          <Field label="Bio">
            <Textarea defaultValue="Writes programs for the Analytical Engine." />
          </Field>
          <Button className="justify-self-start">Save</Button>
        </Tabs.Panel>
        <Tabs.Panel value="Notifications">
          <Card>
            <Card.Header>
              <Card.Title>Email</Card.Title>
              <Card.Description>Choose what we send to ada@example.com.</Card.Description>
            </Card.Header>
            <Card.Content className="grid gap-4">
              <Switch defaultChecked label="Weekly summary" />
              <Switch defaultChecked label="Someone joins the household" />
              <Switch label="Product news" />
            </Card.Content>
          </Card>
        </Tabs.Panel>
        <Tabs.Panel value="Billing">
          <Text tone="muted">You are on the free plan.</Text>
        </Tabs.Panel>
      </Tabs>
    </Screen>
  ),
};

const COURSES = ['Starter', 'Main course', 'Side', 'Dessert', 'Drink'];

export const NewMeal: StoryDefinition = {
  render: () => (
    <Screen title="Meals">
      <Text tone="muted">Open the dialog to see a form in an overlay.</Text>
      <Dialog defaultOpen>
        <Dialog.Trigger render={<Button className="justify-self-start" />}>New meal</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>New meal</Dialog.Title>
            <Dialog.Description>Add a meal to this week's plan.</Dialog.Description>
          </Dialog.Header>
          <div className="grid gap-4">
            <Field label="Name">
              <Input defaultValue="Lentil soup" />
            </Field>
            <Combobox defaultValue="Main course" items={COURSES}>
              <div className="grid gap-2">
                <label className="text-sm font-medium" htmlFor="new-meal-course">
                  Course
                </label>
                <Combobox.Input id="new-meal-course" placeholder="Search courses…" />
              </div>
              <Combobox.Content>
                <Combobox.Empty>No course found.</Combobox.Empty>
                <Combobox.List>
                  {(course: string) => (
                    <Combobox.Item key={course} value={course}>
                      {course}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Content>
            </Combobox>
            <Field label="Notes">
              <Textarea placeholder="Ingredients, timing…" />
            </Field>
          </div>
          <Dialog.Footer>
            <Dialog.Close render={<Button variant="outline" />}>Cancel</Dialog.Close>
            <Button>Add meal</Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
    </Screen>
  ),
};
