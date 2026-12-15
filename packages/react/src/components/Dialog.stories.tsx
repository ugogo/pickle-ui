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
  subcomponents: {
    'Dialog.Close': Dialog.Close,
    'Dialog.Content': Dialog.Content,
    'Dialog.Description': Dialog.Description,
    'Dialog.Footer': Dialog.Footer,
    'Dialog.Header': Dialog.Header,
    'Dialog.Panel': Dialog.Panel,
    'Dialog.Title': Dialog.Title,
    'Dialog.Trigger': Dialog.Trigger,
  },
  title: 'Overlays/Dialog',
} satisfies Meta<typeof Dialog>;

export default meta;
type DialogSize = NonNullable<DialogContentProps['size']>;

type StoryDefinition = StoryObj<typeof meta>;

const OPEN_COLUMNS: ComponentMatrixColumn[] = [
  { description: 'In a frame that stands for the screen', key: 'open', label: 'Open' },
];

const SIZE_ROWS: (ComponentMatrixRow & { key: DialogSize })[] = [
  { description: 'max-w-sm', key: 'sm', label: 'Small' },
  { description: 'max-w-lg, the default', key: 'md', label: 'Medium' },
  { description: 'max-w-2xl', key: 'lg', label: 'Large' },
];

const profileSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name.'),
  username: z.string().trim().min(2, 'Use at least 2 characters.'),
});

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

function ContentCell({ row }: ComponentMatrixCellProps) {
  const Content = CONTENTS[row.key];

  return (
    <OpenDialog className="h-96" showCloseButton={row.key !== 'no-close'}>
      <Content />
    </OpenDialog>
  );
}

/**
 * A `Form` around the header, panel and footer, so `Form.Button` in the footer
 * submits it. `contents` (and no `space-y`) keeps the three parts laid out
 * by the dialog.
 */
function FormContent() {
  const form = useForm<z.infer<typeof profileSchema>>({
    defaultValues: { name: 'Ada Lovelace', username: 'ada' },
    resolver: zodResolver(profileSchema),
  });

  return (
    <Form className="contents space-y-0" form={form} onSubmit={() => {}}>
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
    <Story.Frame className="max-w-3xl">
      {(container) => (
        <Dialog modal={false} open>
          <Dialog.Content initialFocus={false} portalProps={{ container }}>
            <Dialog.Header>
              <Dialog.Title>Team members</Dialog.Title>
              <Dialog.Description>
                This dialog fades and shrinks behind the next one.
              </Dialog.Description>
            </Dialog.Header>
            <Dialog modal={false} open>
              <Dialog.Content initialFocus={false} portalProps={{ container }} size="sm">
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
          </Dialog.Content>
        </Dialog>
      )}
    </Story.Frame>
  );
}

/** Not modal, so the page still scrolls and no dialog takes the focus. */
function OpenDialog({ className, ...props }: DialogContentProps & { className?: string }) {
  return (
    <Story.Frame className={className}>
      {(container) => (
        <Dialog modal={false} open>
          <Dialog.Content initialFocus={false} portalProps={{ container }} {...props} />
        </Dialog>
      )}
    </Story.Frame>
  );
}

function SizeCell({ row }: ComponentMatrixCellProps) {
  return (
    <OpenDialog className="h-72" size={row.key as DialogSize}>
      <BasicContent />
    </OpenDialog>
  );
}

const CONTENTS: Record<string, React.ComponentType> = {
  basic: BasicContent,
  form: FormContent,
  long: LongContent,
  'no-close': NoCloseContent,
};

/** `Dialog.Panel` scrolls between the header and the footer, which stay in view. */
export const Default: StoryDefinition = {
  render: () => (
    <Dialog>
      <Dialog.Trigger render={<Button variant="outline" />}>Release notes</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Release notes</Dialog.Title>
          <Dialog.Description>What changed in version 1.0.</Dialog.Description>
        </Dialog.Header>
        <Dialog.Panel>
          <Text>Dialogs animate in and out, and keep focus inside until they close.</Text>
        </Dialog.Panel>
        <Dialog.Footer>
          <Dialog.Close render={<Button />}>Got it</Dialog.Close>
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

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Dialog">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={ContentCell}
          cellClassName="p-0"
          columns={OPEN_COLUMNS}
          rows={CONTENT_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix Cell={SizeCell} cellClassName="p-0" columns={OPEN_COLUMNS} rows={SIZE_ROWS} />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid justify-items-start gap-3">
          <Text tone="muted" variant="small">
            Nested: the first dialog fades and shrinks behind the next one
          </Text>
          <NestedDialog />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
