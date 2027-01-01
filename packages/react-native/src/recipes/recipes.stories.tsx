import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { AlertDialog } from '../components/alert-dialog';
import { Button } from '../components/button';
import { Card } from '../components/card';
import { Dialog } from '../components/dialog';
import { Form } from '../components/form/form';
import { Menu } from '../components/menu';

/** Several components working together. Each example is one component of your app. */
const meta = {
  title: 'Recipes',
} satisfies Meta;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

/** Stands in for your API. */
const request = () => new Promise((resolve) => setTimeout(resolve, 1000));

/**
 * The form wraps the header, the panel and the footer, so the footer's button submits it.
 * `shrink` lets the panel scroll inside the dialog, and `gap-4` keeps the dialog's spacing.
 * `BottomSheet` takes the same shape, with `gap-0`.
 */
export const FormInDialog: StoryDefinition = {
  render: function InviteDialog() {
    const [isOpen, setOpen] = React.useState(false);

    const form = useForm({
      defaultValues: { email: '', role: '' },
      resolver: zodResolver(
        z.object({
          email: z.email('Enter a valid email address.'),
          role: z.string().min(1, 'Pick a role.'),
        }),
      ),
    });

    return (
      <Dialog
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          // Drops the edits a cancel left.
          if (nextOpen) form.reset();
        }}
        open={isOpen}
      >
        <Dialog.Trigger className="self-start">Invite</Dialog.Trigger>
        <Dialog.Content>
          <Form className="shrink gap-4" form={form} onSubmit={() => setOpen(false)}>
            <Dialog.Header>
              <Dialog.Title>Invite a member</Dialog.Title>
              <Dialog.Description>They get an email with a link.</Dialog.Description>
            </Dialog.Header>
            <Dialog.Panel contentContainerClassName="gap-4">
              <Form.Field label="Email" name="email">
                <Form.Input autoCapitalize="none" autoComplete="email" inputMode="email" />
              </Form.Field>
              <Form.Field label="Role" name="role">
                <Form.RadioGroup>
                  <Form.RadioGroup.Item label="Viewer" value="viewer" />
                  <Form.RadioGroup.Item label="Editor" value="editor" />
                </Form.RadioGroup>
              </Form.Field>
            </Dialog.Panel>
            <Dialog.Footer>
              <Dialog.Close variant="outline">Cancel</Dialog.Close>
              <Form.Button>Send</Form.Button>
            </Dialog.Footer>
          </Form>
        </Dialog.Content>
      </Dialog>
    );
  },
};

/**
 * An `AlertDialog` that waits for a request controls `open`. Its action is a plain button, not
 * `AlertDialog.Close`, and `onOpenChange` ignores the back button and the backdrop while the
 * request runs.
 */
export const ConfirmThenWait: StoryDefinition = {
  render: function DeleteProject() {
    const [isOpen, setOpen] = React.useState(false);
    const [isPending, setPending] = React.useState(false);

    return (
      <AlertDialog onOpenChange={(next) => isPending || setOpen(next)} open={isOpen}>
        <AlertDialog.Trigger className="self-start" variant="destructive">
          Delete
        </AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Header>
            <AlertDialog.Title>Delete project?</AlertDialog.Title>
            <AlertDialog.Description>Its pages and files go with it.</AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Close disabled={isPending} variant="outline">
              Cancel
            </AlertDialog.Close>
            <Button
              loading={isPending}
              onPress={async () => {
                setPending(true);

                try {
                  await request();
                  setOpen(false);
                } finally {
                  setPending(false);
                }
              }}
              variant="destructive"
            >
              Delete
            </Button>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
    );
  },
};

/**
 * A menu item opens an overlay through state: the overlay is controlled and has no `Trigger`.
 * The fields sit in a `Form` for their labels, even with no validation.
 * `formState.isSubmitting` is true while `onSubmit`'s promise runs.
 */
export const EditFromMenu: StoryDefinition = {
  render: function MemberActions() {
    const [isEditing, setEditing] = React.useState(false);
    const form = useForm({ defaultValues: { name: 'Ada Lovelace', role: 'owner' } });

    return (
      <>
        <Menu>
          <Menu.Trigger className="self-start" variant="outline">
            Actions
          </Menu.Trigger>
          <Menu.Content align="start">
            <Menu.Item onPress={() => setEditing(true)}>Edit</Menu.Item>
            <Menu.Item variant="destructive">Remove</Menu.Item>
          </Menu.Content>
        </Menu>

        <Dialog onOpenChange={setEditing} open={isEditing}>
          <Dialog.Content>
            <Form
              className="shrink gap-4"
              form={form}
              onSubmit={async () => {
                await request();
                setEditing(false);
              }}
            >
              <Dialog.Header>
                <Dialog.Title>Edit member</Dialog.Title>
              </Dialog.Header>
              <Dialog.Panel contentContainerClassName="gap-4">
                <Form.Field label="Name" name="name">
                  <Form.Input autoComplete="name" />
                </Form.Field>
                <Form.Field label="Role" name="role">
                  <Form.RadioGroup>
                    <Form.RadioGroup.Item label="Owner" value="owner" />
                    <Form.RadioGroup.Item label="Member" value="member" />
                  </Form.RadioGroup>
                </Form.Field>
              </Dialog.Panel>
              <Dialog.Footer>
                <Dialog.Close variant="outline">Cancel</Dialog.Close>
                <Form.Button loading={form.formState.isSubmitting}>Save</Form.Button>
              </Dialog.Footer>
            </Form>
          </Dialog.Content>
        </Dialog>
      </>
    );
  },
};

/**
 * `Form.Button` submits the form it sits in, so the `Form` wraps the card's header, content and
 * footer.
 */
export const FormInCard: StoryDefinition = {
  render: function SignIn() {
    const form = useForm({
      defaultValues: { email: '', remember: true },
      resolver: zodResolver(
        z.object({ email: z.email('Enter a valid email address.'), remember: z.boolean() }),
      ),
    });

    return (
      <Card className="max-w-sm">
        <Form className="gap-4" form={form} onSubmit={(values) => form.reset(values)}>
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
          </Card.Content>
          <Card.Footer>
            <Form.Button className="self-start">Send link</Form.Button>
          </Card.Footer>
        </Form>
      </Card>
    );
  },
};
