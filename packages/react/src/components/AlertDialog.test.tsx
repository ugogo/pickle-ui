import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { AlertDialog, type AlertDialogProps } from './AlertDialog';

type RenderProps = Pick<AlertDialogProps, 'disablePointerDismissal'>;

async function openAlertDialog(props: RenderProps = {}) {
  const onOpenChange = vi.fn();
  renderAlertDialog({ ...props, onOpenChange });
  fireEvent.click(screen.getByRole('button', { name: 'Delete project' }));

  const dialog = await screen.findByRole('alertdialog');
  // The viewport covers the backdrop, so it receives clicks around the popup.
  const viewport = dialog.closest('[role=presentation]')!;
  onOpenChange.mockClear();

  return { dialog, onOpenChange, viewport };
}

/** Presses and releases on `target`, like a real mouse click. */
function press(target: Element) {
  fireEvent.pointerDown(target, { button: 0, pointerType: 'mouse' });
  fireEvent.mouseDown(target, { button: 0 });
  fireEvent.pointerUp(target, { button: 0, pointerType: 'mouse' });
  fireEvent.mouseUp(target, { button: 0 });
  fireEvent.click(target, { button: 0 });
}

function renderAlertDialog(props: AlertDialogProps = {}) {
  return render(
    <AlertDialog {...props}>
      <AlertDialog.Trigger>Delete project</AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Header>
          <AlertDialog.Title>Delete project?</AlertDialog.Title>
          <AlertDialog.Description>This action cannot be undone.</AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Footer>
          <AlertDialog.Close>Cancel</AlertDialog.Close>
          <AlertDialog.Close>Delete</AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>,
  );
}

describe('AlertDialog', () => {
  it('opens an alertdialog with an accessible name and description', async () => {
    const { dialog } = await openAlertDialog();

    expect(dialog).toHaveAccessibleName('Delete project?');
    expect(dialog).toHaveAccessibleDescription('This action cannot be undone.');
    expect(dialog).toHaveAttribute('data-slot', 'alert-dialog-content');
    expect(document.querySelector('[data-slot=alert-dialog-backdrop]')).toBeTruthy();
    expect(within(dialog).queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('closes from AlertDialog.Close', async () => {
    const { dialog } = await openAlertDialog();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));

    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
  });

  it('closes on backdrop click by default', async () => {
    const { dialog, onOpenChange, viewport } = await openAlertDialog();

    expect(dialog).toHaveAttribute('role', 'alertdialog');

    await act(async () => press(viewport));

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(
      false,
      expect.objectContaining({ reason: 'outside-press' }),
    );
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
  });

  it('stays open on backdrop click with disablePointerDismissal', async () => {
    const { dialog, onOpenChange, viewport } = await openAlertDialog({
      disablePointerDismissal: true,
    });

    expect(dialog).toHaveAttribute('role', 'alertdialog');

    await act(async () => press(viewport));

    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
  });

  it('keeps its content when disablePointerDismissal changes while open', async () => {
    function Confirm({ pending }: { pending: boolean }) {
      return (
        <AlertDialog defaultOpen disablePointerDismissal={pending}>
          <AlertDialog.Content>
            <AlertDialog.Title>Delete project?</AlertDialog.Title>
            <input aria-label="Project name" />
          </AlertDialog.Content>
        </AlertDialog>
      );
    }

    const { rerender } = render(<Confirm pending={false} />);
    const input = await screen.findByRole('textbox', { name: 'Project name' });

    fireEvent.change(input, { target: { value: 'pickle' } });
    rerender(<Confirm pending />);

    expect(screen.getByRole('textbox', { name: 'Project name' })).toBe(input);
    expect(input).toHaveValue('pickle');
  });

  it('renders in the portal container', async () => {
    const container = document.createElement('div');

    document.body.append(container);
    render(
      <AlertDialog defaultOpen>
        <AlertDialog.Content portalProps={{ container }}>
          <AlertDialog.Title>Delete project?</AlertDialog.Title>
        </AlertDialog.Content>
      </AlertDialog>,
    );

    expect(container).toContainElement(await screen.findByRole('alertdialog'));
    container.remove();
  });
});
