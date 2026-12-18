import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod/v4';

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
        Dialogs now share their look with alert dialogs, animate in and out, and close from the
        backdrop or the back button.
      </Text>
      <Dialog.Footer>
        <Dialog.Close>Got it</Dialog.Close>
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

/** A `Form` around the header, panel and footer, so `Form.Button` in the footer submits it. */
function FormContent() {
  const form = useForm<z.infer<typeof profileSchema>>({
    defaultValues: { name: 'Ada Lovelace', username: 'ada' },
    resolver: zodResolver(profileSchema),
  });

  return (
    <Form className="shrink gap-4" form={form} onSubmit={() => {}}>
      <Dialog.Header>
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description>
          Make changes to your profile, then save when you are done.
        </Dialog.Description>
      </Dialog.Header>
      <Dialog.Panel contentContainerClassName="gap-4">
        <Form.Field label="Name" name="name">
          <Form.Input autoComplete="name" />
        </Form.Field>
        <Form.Field description="Shown on your public profile." label="Username" name="username">
          <Form.Input autoCapitalize="none" autoComplete="username" />
        </Form.Field>
      </Dialog.Panel>
      <Dialog.Footer>
        <Dialog.Close variant="outline">Cancel</Dialog.Close>
        <Form.Button>Save changes</Form.Button>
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
        <Dialog.Close variant="outline">Sign out</Dialog.Close>
        <Dialog.Close>Stay signed in</Dialog.Close>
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
      <Dialog.Panel contentContainerClassName="gap-2">
        {CHANGES.map((change) => (
          <Text key={change}>{change}</Text>
        ))}
      </Dialog.Panel>
      <Dialog.Footer>
        <Dialog.Close>Close</Dialog.Close>
      </Dialog.Footer>
    </>
  );
}

// Siblings, where an app nests them: open on the first render, a nested dialog would portal
// before its parent and draw under it.
function NestedDialog() {
  return (
    <Story.Frame className="h-80">
      {(portalProps) => (
        <>
          <Dialog open>
            <Dialog.Content
              // As the web's `initialFocus={false}`: it would take focus.
              onOpenAutoFocus={(event) => event.preventDefault()}
              portalProps={portalProps}
            >
              <Dialog.Header>
                <Dialog.Title>Team members</Dialog.Title>
                <Dialog.Description>The next dialog opens over this one.</Dialog.Description>
              </Dialog.Header>
            </Dialog.Content>
          </Dialog>
          <Dialog open>
            <Dialog.Content
              // As the web's `initialFocus={false}`: it would take focus.
              onOpenAutoFocus={(event) => event.preventDefault()}
              portalProps={portalProps}
              size="sm"
            >
              <Dialog.Header>
                <Dialog.Title>Invite a member</Dialog.Title>
                <Dialog.Description>They get an email with a link.</Dialog.Description>
              </Dialog.Header>
              <Input accessibilityLabel="Email" inputMode="email" placeholder="ada@example.com" />
              <Dialog.Footer>
                <Dialog.Close>Send</Dialog.Close>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog>
        </>
      )}
    </Story.Frame>
  );
}

function OpenDialog({ className, ...props }: DialogContentProps & { className?: string }) {
  return (
    <Story.Frame className={className}>
      {(portalProps) => (
        <Dialog open>
          <Dialog.Content
            // As the web's `initialFocus={false}`: the last dialog to open would take focus.
            onOpenAutoFocus={(event) => event.preventDefault()}
            portalProps={portalProps}
            {...props}
          />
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
      <Dialog.Trigger className="self-start" variant="outline">
        Release notes
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Release notes</Dialog.Title>
          <Dialog.Description>What changed in version 1.0.</Dialog.Description>
        </Dialog.Header>
        <Dialog.Panel>
          <Text>Dialogs animate in and out, and close from the backdrop or the back button.</Text>
        </Dialog.Panel>
        <Dialog.Footer>
          <Dialog.Close>Got it</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  ),
};

/**
 * A `Form` around the header, panel and footer, so `Form.Button` in the footer
 * submits it. `shrink` lets the panel scroll inside the dialog, and `gap-4` keeps the dialog's
 * spacing between the parts.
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
        <Dialog.Trigger className="self-start" variant="outline">
          Edit profile
        </Dialog.Trigger>
        <Dialog.Content>
          <Form className="shrink gap-4" form={form} onSubmit={() => setOpen(false)}>
            <Dialog.Header>
              <Dialog.Title>Edit profile</Dialog.Title>
              <Dialog.Description>Make changes, then save when you are done.</Dialog.Description>
            </Dialog.Header>
            <Dialog.Panel contentContainerClassName="gap-4">
              <Form.Field label="Name" name="name">
                <Form.Input autoComplete="name" />
              </Form.Field>
              <Form.Field label="Username" name="username">
                <Form.Input autoCapitalize="none" autoComplete="username" />
              </Form.Field>
            </Dialog.Panel>
            <Dialog.Footer>
              <Dialog.Close variant="outline">Cancel</Dialog.Close>
              <Form.Button>Save changes</Form.Button>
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
        <View className="items-start gap-3">
          {/* The web's first dialog also shrinks behind the next; a native one stays as it is. */}
          <Text tone="muted" variant="small">
            Nested: the next dialog opens over the first
          </Text>
          <NestedDialog />
        </View>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
