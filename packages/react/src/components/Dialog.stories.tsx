import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

import { Button } from './Button';
import { Dialog, type DialogContentProps } from './Dialog';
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
  parameters: {
    layout: 'fullscreen',
  },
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

const CONTENT_ROWS: ComponentMatrixRow[] = [
  { description: 'Header, body text and one action', key: 'basic', label: 'Basic' },
  {
    description: 'showCloseButton={false}, two actions',
    key: 'no-close',
    label: 'Without close button',
  },
  { description: 'Fields between header and footer', key: 'form', label: 'Form' },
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
  const { size } = SIZE_COLUMNS.find((item) => item.key === column.key)!;
  const Content = CONTENTS[row.key];

  return (
    <Dialog>
      <Dialog.Trigger render={<Button variant="outline" />}>Open</Dialog.Trigger>
      <Dialog.Content showCloseButton={row.key !== 'no-close'} size={size}>
        <Content />
      </Dialog.Content>
    </Dialog>
  );
}

function FormContent() {
  return (
    <>
      <Dialog.Header>
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description>
          Make changes to your profile, then save when you are done.
        </Dialog.Description>
      </Dialog.Header>
      <div className="grid gap-4">
        <Text as="label" className="grid gap-2 font-medium">
          Name
          <Input defaultValue="Ada Lovelace" />
        </Text>
        <Text as="label" className="grid gap-2 font-medium">
          Username
          <Input defaultValue="@ada" />
        </Text>
      </div>
      <Dialog.Footer>
        <Dialog.Close render={<Button variant="outline" />}>Cancel</Dialog.Close>
        <Button type="submit">Save changes</Button>
      </Dialog.Footer>
    </>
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
              <Input aria-label="Email" placeholder="ada@example.com" type="email" />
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

const CONTENTS: Record<string, () => ReactNode> = {
  basic: BasicContent,
  form: FormContent,
  long: LongContent,
  'no-close': NoCloseContent,
};

export const All: StoryDefinition = {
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
