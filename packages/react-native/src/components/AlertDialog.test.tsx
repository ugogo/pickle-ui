import { PortalHost } from '@rn-primitives/portal';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react-native';

import { AlertDialog, type AlertDialogProps } from './AlertDialog';

async function openAlertDialog(props: AlertDialogProps = {}) {
  await render(
    <>
      <AlertDialog {...props}>
        <AlertDialog.Trigger>Delete project</AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Header>
            <AlertDialog.Title>Delete project?</AlertDialog.Title>
            <AlertDialog.Description>This action cannot be undone.</AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Close>Cancel</AlertDialog.Close>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
      <PortalHost />
    </>,
  );
  await fireEvent.press(screen.getByRole('button', { name: 'Delete project' }));

  return popup();
}

/** The popup has no accessible role query: a View is no accessibility element, or it would hide its children. */
function popup() {
  let element = screen.getByRole('heading', { name: 'Delete project?' }).parent;
  while (element && element.props.role !== 'alertdialog') element = element.parent;

  return element!;
}

describe('AlertDialog', () => {
  it('opens an alertdialog with a heading and no close icon', async () => {
    const dialog = await openAlertDialog();

    expect(within(dialog).getByRole('heading', { name: 'Delete project?' })).toBeOnTheScreen();
    expect(within(dialog).queryByRole('button', { name: 'Close' })).toBeNull();
  });

  it('closes from AlertDialog.Close', async () => {
    const dialog = await openAlertDialog();

    await fireEvent.press(within(dialog).getByRole('button', { name: 'Cancel' }));

    await waitFor(() => expect(screen.queryByRole('heading')).toBeNull());
  });

  it('closes from a press on the backdrop', async () => {
    const dialog = await openAlertDialog();

    await fireEvent.press(dialog.parent!);

    await waitFor(() => expect(screen.queryByRole('heading')).toBeNull());
  });

  it('stays open on a backdrop press with disablePointerDismissal', async () => {
    const dialog = await openAlertDialog({ disablePointerDismissal: true });

    await fireEvent.press(dialog.parent!);

    expect(popup()).toBeOnTheScreen();
  });
});
