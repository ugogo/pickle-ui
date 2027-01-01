import { PortalHost } from '@rn-primitives/portal';
import {
  act,
  fireEvent,
  render,
  screen,
  userEvent,
  waitFor,
  within,
} from '@testing-library/react-native';
import { BackHandler } from 'react-native';

import { AlertDialog, type AlertDialogProps } from './alert-dialog';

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

    expect(within(dialog).queryByRole('button', { name: 'Close' })).toBeNull();
  });

  it('scrolls its header, not its footer', async () => {
    const dialog = await openAlertDialog();
    const [scroller] = dialog.queryAll((element) => element.type === 'RCTScrollView');

    expect(within(scroller).getByRole('heading', { name: 'Delete project?' })).toBeOnTheScreen();
    expect(within(scroller).queryByRole('button', { name: 'Cancel' })).toBeNull();
  });

  it('closes from AlertDialog.Close', async () => {
    const dialog = await openAlertDialog();

    await userEvent.press(within(dialog).getByRole('button', { name: 'Cancel' }));

    await waitFor(() => expect(screen.queryByRole('heading')).toBeNull());
  });

  it('reports the back button to the latest onOpenChange', async () => {
    const addEventListener = jest.spyOn(BackHandler, 'addEventListener');
    const [first, latest] = [jest.fn(), jest.fn()];

    const alertDialog = (onOpenChange: AlertDialogProps['onOpenChange']) => (
      <>
        <AlertDialog onOpenChange={onOpenChange} open>
          <AlertDialog.Content>
            <AlertDialog.Title>Delete project?</AlertDialog.Title>
          </AlertDialog.Content>
        </AlertDialog>
        <PortalHost />
      </>
    );

    await render(alertDialog(first));
    await screen.rerender(alertDialog(latest));

    const [, pressBack] = addEventListener.mock.lastCall!;
    await act(async () => void pressBack({ timeStamp: 0, type: 'hardwareBackPress' }));

    expect(first).not.toHaveBeenCalled();
    expect(latest.mock.calls).toEqual([[false]]);
  });

  it('closes from a press on the backdrop', async () => {
    const dialog = await openAlertDialog();

    await fireEvent.press(dialog.parent!);

    await waitFor(() => expect(screen.queryByRole('heading')).toBeNull());
  });

  it('stays open on a backdrop press with disablePointerDismissal', async () => {
    const onOpenChange = jest.fn();
    const dialog = await openAlertDialog({ disablePointerDismissal: true, onOpenChange });

    await fireEvent.press(dialog.parent!);

    expect(onOpenChange).not.toHaveBeenCalledWith(false);
  });
});
