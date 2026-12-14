import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Button } from './Button';
import { Dialog, type DialogContentProps } from './Dialog';
import { Form } from './form/Form';
import { Input } from './form/Input';
import {
  type ComponentMatrixCellProps,
  type ComponentMatrixColumn,
  type ComponentMatrixRow,
  Story,
} from './helpers/Story';
import { Text } from './Text';

const meta = {
  component: Dialog,
  title: 'components/Dialog',
} satisfies Meta<typeof Dialog>;

export default meta;
type DialogSize = NonNullable<DialogContentProps['size']>;

type StoryDefinition = StoryObj<typeof meta>;

const SIZE_COLUMNS: (ComponentMatrixColumn & { size: DialogSize })[] = [
  { description: 'max-w-sm', key: 'sm', label: 'Small', size: 'sm' },
  { description: 'max-w-lg, the default', key: 'md', label: 'Medium', size: 'md' },
  { description: 'max-w-2xl', key: 'lg', label: 'Large', size: 'lg' },
];

const profileSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name.'),
  username: z.string().trim().min(2, 'Use at least 2 characters.'),
});

type ContentProps = { onDone: () => void };

const CONTENT_ROWS: ComponentMatrixRow[] = [
  { description: 'Header, body text and one action', key: 'basic', label: 'Basic' },
  {
    description: 'showCloseButton={false}, two actions',
    key: 'no-close',
    label: 'Without close button',
  },
  { description: 'A Form around the header, panel and footer', key: 'form', label: 'Form' },
  {
    description: 'A wrapping title and a Dialog.Panel that scrolls',
    key: 'long',
    label: 'Long content',
  },
];

function BasicContent() {
  return (
    <>
      <Dialog.Header>
        <Dialog.Title>Release notes</Dialog.Title>
        <Dialog.Description>What changed in version 1.0.</Dialog.Description>
      </Dialog.Header>
      <Text>
        Dialogs now share their look with alert dialogs, animate in and out, and keep focus inside
        until they close.
      </Text>
      <Dialog.Footer>
        <Dialog.Close render={<Button />}>Got it</Dialog.Close>
      </Dialog.Footer>
    </>
  );
}

function DialogMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const [open, setOpen] = React.useState(false);
  const { size } = SIZE_COLUMNS.find((item) => item.key === column.key)!;
  const Content = CONTENTS[row.key];

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <Dialog.Trigger render={<Button variant="outline" />}>Open</Dialog.Trigger>
      <Dialog.Content showCloseButton={row.key !== 'no-close'} size={size}>
        <Content onDone={() => setOpen(false)} />
      </Dialog.Content>
    </Dialog>
  );
}

/**
 * A `Form` around the header, panel and footer, so `Form.Button` in the footer
 * submits it. `contents` (and no `space-y`) keeps the three parts laid out
 * by the dialog.
 */
function FormContent({ onDone }: ContentProps) {
  const form = useForm<z.infer<typeof profileSchema>>({
    defaultValues: { name: 'Ada Lovelace', username: 'ada' },
    resolver: zodResolver(profileSchema),
  });

  return (
    <Form className="contents space-y-0" form={form} onSubmit={onDone}>
      <Dialog.Header>
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description>
          Make changes to your profile, then save when you are done.
        </Dialog.Description>
      </Dialog.Header>
      <Dialog.Panel className="space-y-4">
        <Form.Field label="Name" name="name">
          <Form.Input autoComplete="name" />
        </Form.Field>
        <Form.Field description="Shown on your public profile." label="Username" name="username">
          <Form.Input autoComplete="username" />
        </Form.Field>
      </Dialog.Panel>
      <Dialog.Footer>
        <Dialog.Close render={<Button variant="outline" />}>Cancel</Dialog.Close>
        <Form.Button type="submit">Save changes</Form.Button>
      </Dialog.Footer>
    </Form>
  );
}

function NoCloseContent() {
  return (
    <>
      <Dialog.Header>
        <Dialog.Title>Session expiring</Dialog.Title>
        <Dialog.Description>You will be signed out in two minutes.</Dialog.Description>
      </Dialog.Header>
      <Dialog.Footer>
        <Dialog.Close render={<Button variant="outline" />}>Sign out</Dialog.Close>
        <Dialog.Close render={<Button />}>Stay signed in</Dialog.Close>
      </Dialog.Footer>
    </>
  );
}

const CHANGES = Array.from({ length: 30 }, (_, index) => `Version 1.${30 - index}.0 fixes a bug.`);

function LongContent() {
  return (
    <>
      <Dialog.Header>
        <Dialog.Title>
          A title long enough to wrap onto a second line beside the button
        </Dialog.Title>
        <Dialog.Description>
          Dialog.Panel scrolls between the header and the footer.
        </Dialog.Description>
      </Dialog.Header>
      <Dialog.Panel className="grid gap-2">
        {CHANGES.map((change) => (
          <Text key={change}>{change}</Text>
        ))}
      </Dialog.Panel>
      <Dialog.Footer>
        <Dialog.Close render={<Button />}>Close</Dialog.Close>
      </Dialog.Footer>
    </>
  );
}

function NestedDialog() {
  return (
    <Dialog>
      <Dialog.Trigger render={<Button variant="outline" />}>Open</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Team members</Dialog.Title>
          <Dialog.Description>
            This dialog fades and shrinks behind the next one.
          </Dialog.Description>
        </Dialog.Header>
        <Dialog.Footer>
          <Dialog>
            <Dialog.Trigger render={<Button />}>Invite</Dialog.Trigger>
            <Dialog.Content size="sm">
              <Dialog.Header>
                <Dialog.Title>Invite a member</Dialog.Title>
                <Dialog.Description>They get an email with a link.</Dialog.Description>
              </Dialog.Header>
              <Input aria-label="Email" inputMode="email" placeholder="ada@example.com" />
              <Dialog.Footer>
                <Dialog.Close render={<Button />}>Send</Dialog.Close>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}

const CONTENTS: Record<string, React.ComponentType<ContentProps>> = {
  basic: BasicContent,
  form: FormContent,
  long: LongContent,
  'no-close': NoCloseContent,
};

export const Default: StoryDefinition = {
  render: () => (
    <Dialog>
      <Dialog.Trigger render={<Button variant="outline" />}>Release notes</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Release notes</Dialog.Title>
          <Dialog.Description>What changed in version 1.0.</Dialog.Description>
        </Dialog.Header>
        <Text>Dialogs animate in and out, and keep focus inside until they close.</Text>
        <Dialog.Footer>
          <Dialog.Close render={<Button />}>Got it</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  ),
};

/** `open` and `onOpenChange` control the dialog, here to close it once an action is done. */
export const Controlled: StoryDefinition = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <Dialog onOpenChange={setOpen} open={open}>
        <Dialog.Trigger render={<Button variant="outline" />}>Sign out</Dialog.Trigger>
        <Dialog.Content showCloseButton={false} size="sm">
          <Dialog.Header>
            <Dialog.Title>Session expiring</Dialog.Title>
            <Dialog.Description>You will be signed out in two minutes.</Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <Dialog.Close render={<Button variant="outline" />}>Sign out</Dialog.Close>
            <Button onClick={() => setOpen(false)}>Stay signed in</Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
    );
  },
};

/** `Dialog.Panel` scrolls between the header and the footer, which stay in view. */
export const ScrollingPanel: StoryDefinition = {
  render: () => (
    <Dialog>
      <Dialog.Trigger render={<Button variant="outline" />}>Changelog</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Changelog</Dialog.Title>
          <Dialog.Description>Every release since version 1.0.</Dialog.Description>
        </Dialog.Header>
        <Dialog.Panel className="grid gap-2">
          {Array.from({ length: 30 }, (_, index) => (
            <Text key={index}>Version 1.{30 - index}.0 fixes a bug.</Text>
          ))}
        </Dialog.Panel>
        <Dialog.Footer>
          <Dialog.Close render={<Button />}>Close</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  ),
};

/**
 * A `Form` around the header, panel and footer, so `Form.Button` in the footer
 * submits it. `contents` and `space-y-0` leave their layout to the dialog.
 */
export const WithForm: StoryDefinition = {
  render: () => {
    const [open, setOpen] = React.useState(false);
    const form = useForm({
      defaultValues: { name: 'Ada Lovelace', username: 'ada' },
      resolver: zodResolver(
        z.object({
          name: z.string().trim().min(1, 'Enter your name.'),
          username: z.string().trim().min(2, 'Use at least 2 characters.'),
        }),
      ),
    });

    return (
      <Dialog onOpenChange={setOpen} open={open}>
        <Dialog.Trigger render={<Button variant="outline" />}>Edit profile</Dialog.Trigger>
        <Dialog.Content>
          <Form className="contents space-y-0" form={form} onSubmit={() => setOpen(false)}>
            <Dialog.Header>
              <Dialog.Title>Edit profile</Dialog.Title>
              <Dialog.Description>Make changes, then save when you are done.</Dialog.Description>
            </Dialog.Header>
            <Dialog.Panel className="space-y-4">
              <Form.Field label="Name" name="name">
                <Form.Input autoComplete="name" />
              </Form.Field>
              <Form.Field label="Username" name="username">
                <Form.Input autoComplete="username" />
              </Form.Field>
            </Dialog.Panel>
            <Dialog.Footer>
              <Dialog.Close render={<Button variant="outline" />}>Cancel</Dialog.Close>
              <Form.Button type="submit">Save changes</Form.Button>
            </Dialog.Footer>
          </Form>
        </Dialog.Content>
      </Dialog>
    );
  },
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Dialog">
      <Story.Section title="Sizes and content">
        <Story.Matrix Cell={DialogMatrixCell} columns={SIZE_COLUMNS} rows={CONTENT_ROWS} />
      </Story.Section>
      <Story.Section title="Nested">
        <NestedDialog />
      </Story.Section>
    </Story.Layout>
  ),
};
