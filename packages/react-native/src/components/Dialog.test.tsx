import { PortalHost } from '@rn-primitives/portal';
import {
  fireEvent,
  render,
  screen,
  userEvent,
  waitFor,
  within,
} from '@testing-library/react-native';

import { Dialog, type DialogContentProps } from './Dialog';

async function openDialog(props: DialogContentProps = {}) {
  await render(
    <>
      <Dialog>
        <Dialog.Trigger>Edit profile</Dialog.Trigger>
        <Dialog.Content {...props}>
          <Dialog.Header>
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description>Changes show on your public page.</Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <Dialog.Close variant="outline">Cancel</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
      <PortalHost />
    </>,
  );
  await fireEvent.press(screen.getByRole('button', { name: 'Edit profile' }));

  return popup();
}

/** The popup has no accessible role query: a View is no accessibility element, or it would hide its children. */
function popup() {
  let element = screen.getByRole('heading', { name: 'Edit profile' }).parent;
  while (element && element.props.role !== 'dialog') element = element.parent;

  return element!;
}

describe('Dialog', () => {
  it('opens a dialog with a heading from its trigger', async () => {
    const dialog = await openDialog();

    expect(within(dialog).getByText('Changes show on your public page.')).toBeOnTheScreen();
  });

  it('cuts a truncated title to one line, in a text of its own', async () => {
    await render(
      <>
        <Dialog defaultOpen>
          <Dialog.Content>
            <Dialog.Title truncate>Edit profile</Dialog.Title>
            <Dialog.Description>Changes show on your public page.</Dialog.Description>
          </Dialog.Content>
        </Dialog>
        <PortalHost />
      </>,
    );

    expect(screen.getByRole('heading', { name: 'Edit profile' })).toHaveProp('numberOfLines', 1);

    // Nested in another text, it would lose its margins.
    expect(screen.getByText('Changes show on your public page.').parent?.type).toBe('View');
  });

  it('closes from Close', async () => {
    const dialog = await openDialog();

    await userEvent.press(within(dialog).getByRole('button', { name: 'Cancel' }));

    await waitFor(() => expect(screen.queryByRole('heading')).toBeNull());
  });

  it('closes from its close button, named by closeLabel', async () => {
    const dialog = await openDialog({ closeLabel: 'Fermer' });

    await userEvent.press(within(dialog).getByRole('button', { name: 'Fermer' }));

    await waitFor(() => expect(screen.queryByRole('heading')).toBeNull());
  });

  it('leaves out the close button with showCloseButton={false}', async () => {
    const dialog = await openDialog({ showCloseButton: false });

    expect(within(dialog).queryByRole('button', { name: 'Close' })).toBeNull();
  });

  it('closes from a press on the backdrop', async () => {
    const dialog = await openDialog();

    await fireEvent.press(dialog.parent!);

    await waitFor(() => expect(screen.queryByRole('heading')).toBeNull());
  });
});
