import type { Meta, StoryObj } from '@storybook/react-vite';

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
import { Toast } from '../components/toast';

/** Several components working together. Each example is one component of your app. */
const meta: Meta = {
  // Each recipe adds its toast through the app's one provider.
  decorators: [
    (Story) => (
      <Toast.Provider>
        <Story />
      </Toast.Provider>
    ),
  ],
  title: 'Recipes',
};

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

/** Stands in for your API. */
const request = () => new Promise((resolve) => setTimeout(resolve, 1000));

/**
 * The form wraps the header, the panel and the footer, so the footer's button submits it.
 * `contents` and `space-y-0` leave their layout to the dialog. `Drawer` and `BottomSheet`
 * take the same shape.
 */
export const FormInDialog: StoryDefinition = {
  render: function InviteDialog() {
    const [isOpen, setOpen] = React.useState(false);
    const toast = Toast.useToast();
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
        <Dialog.Trigger render={<Button />}>Invite</Dialog.Trigger>
        <Dialog.Content>
          <Form
            className="contents space-y-0"
            form={form}
            onSubmit={(values) => {
              setOpen(false);
              toast.add({ description: values.email, title: 'Invitation sent', type: 'success' });
            }}
          >
            <Dialog.Header>
              <Dialog.Title>Invite a member</Dialog.Title>
              <Dialog.Description>They get an email with a link.</Dialog.Description>
            </Dialog.Header>
            <Dialog.Panel className="space-y-4">
              <Form.Field label="Email" name="email">
                <Form.Input autoComplete="email" inputMode="email" />
              </Form.Field>
              <Form.Field label="Role" name="role">
                <Form.RadioGroup>
                  <Form.RadioGroup.Item label="Viewer" value="viewer" />
                  <Form.RadioGroup.Item label="Editor" value="editor" />
                </Form.RadioGroup>
              </Form.Field>
            </Dialog.Panel>
            <Dialog.Footer>
              <Dialog.Close render={<Button variant="outline" />}>Cancel</Dialog.Close>
              <Form.Button type="submit">Send</Form.Button>
            </Dialog.Footer>
          </Form>
        </Dialog.Content>
      </Dialog>
    );
  },
};

/**
 * An `AlertDialog` that waits for a request controls `open`. Its action is a plain button, not
 * `AlertDialog.Close`, and `onOpenChange` ignores Escape and the backdrop while the request
 * runs. A toast reports the result.
 */
export const ConfirmThenWait: StoryDefinition = {
  render: function DeleteProject() {
    const [isOpen, setOpen] = React.useState(false);
    const [isPending, setPending] = React.useState(false);
    const toast = Toast.useToast();

    return (
      <AlertDialog onOpenChange={(next) => isPending || setOpen(next)} open={isOpen}>
        <AlertDialog.Trigger render={<Button variant="destructive" />}>Delete</AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Header>
            <AlertDialog.Title>Delete project?</AlertDialog.Title>
            <AlertDialog.Description>Its pages and files go with it.</AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Close disabled={isPending} render={<Button variant="outline" />}>
              Cancel
            </AlertDialog.Close>
            <Button
              loading={isPending}
              onClick={async () => {
                setPending(true);

                try {
                  await request();
                  setOpen(false);
                  toast.add({ title: 'Project deleted', type: 'success' });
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
    const toast = Toast.useToast();
    const form = useForm({ defaultValues: { name: 'Ada Lovelace', role: 'owner' } });

    return (
      <>
        <Menu>
          <Menu.Trigger render={<Button variant="outline" />}>Actions</Menu.Trigger>
          <Menu.Content align="start">
            <Menu.Item onClick={() => setEditing(true)}>Edit</Menu.Item>
            <Menu.Item variant="destructive">Remove</Menu.Item>
          </Menu.Content>
        </Menu>

        <Dialog onOpenChange={setEditing} open={isEditing}>
          <Dialog.Content>
            <Form
              className="contents space-y-0"
              form={form}
              onSubmit={async (values) => {
                await request();
                setEditing(false);
                toast.add({ title: `${values.name} saved`, type: 'success' });
              }}
            >
              <Dialog.Header>
                <Dialog.Title>Edit member</Dialog.Title>
              </Dialog.Header>
              <Dialog.Panel className="space-y-4">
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
                <Dialog.Close render={<Button variant="outline" />}>Cancel</Dialog.Close>
                <Form.Button loading={form.formState.isSubmitting} type="submit">
                  Save
                </Form.Button>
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
        <Form className="contents space-y-0" form={form} onSubmit={(values) => form.reset(values)}>
          <Card.Header>
            <Card.Title>Sign in</Card.Title>
            <Card.Description>We'll email you a link.</Card.Description>
          </Card.Header>
          <Card.Content className="flex flex-col gap-4">
            <Form.Field label="Email" name="email">
              <Form.Input autoComplete="email" inputMode="email" />
            </Form.Field>
            <Form.Field name="remember">
              <Form.Checkbox label="Keep me signed in" />
            </Form.Field>
          </Card.Content>
          <Card.Footer>
            <Form.Button type="submit">Send link</Form.Button>
          </Card.Footer>
        </Form>
      </Card>
    );
  },
};
