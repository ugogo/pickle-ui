import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Dialog } from './dialog';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function renderDialog(contentProps?: { closeLabel?: string; showCloseButton?: boolean }) {
  return render(
    <Dialog>
      <Dialog.Trigger>Edit profile</Dialog.Trigger>
      <Dialog.Content {...contentProps}>
        <Dialog.Header>
          <Dialog.Title>Profile</Dialog.Title>
          <Dialog.Description>Update your public details.</Dialog.Description>
        </Dialog.Header>
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>,
  );
}

describe('Dialog', () => {
  it('focuses its first button, or itself when it scrolls', async () => {
    const { unmount } = renderDialog({ showCloseButton: false });
    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus());
    unmount();

    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(900);
    renderDialog({ showCloseButton: false });
    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
    await waitFor(() => expect(screen.getByRole('dialog')).toHaveFocus());
  });

  it('lets the keyboard reach a scrolling panel of text, but not one with a field', () => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(private report: () => void) {}
        disconnect() {}
        observe = () => this.report();
        unobserve() {}
      },
    );
    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(500);

    render(
      <Dialog open>
        <Dialog.Content>
          <Dialog.Title>Terms</Dialog.Title>
          <Dialog.Panel data-testid="text">Long text.</Dialog.Panel>
          <Dialog.Panel data-testid="field">
            <input aria-label="Name" />
          </Dialog.Panel>
        </Dialog.Content>
      </Dialog>,
    );

    expect(screen.getByTestId('text')).toHaveAttribute('tabindex', '0');
    expect(screen.getByTestId('field')).not.toHaveAttribute('tabindex');
  });

  it('opens from the trigger with an accessible name and description', async () => {
    renderDialog();

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));

    const dialog = await screen.findByRole('dialog', { name: 'Profile' });

    expect(dialog).toHaveAccessibleDescription('Update your public details.');
    expect(dialog).toHaveAttribute('data-slot', 'dialog-content');
    expect(screen.getByRole('heading', { name: 'Profile' })).toHaveAttribute(
      'data-slot',
      'dialog-title',
    );
    expect(document.querySelector('[data-slot=dialog-backdrop]')).toBeTruthy();
  });

  it('closes from the built-in close button', async () => {
    renderDialog();
    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));

    const dialog = await screen.findByRole('dialog', { name: 'Profile' });
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes from Dialog.Close', async () => {
    renderDialog();
    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));

    const dialog = await screen.findByRole('dialog', { name: 'Profile' });
    fireEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('names the close button with closeLabel', async () => {
    renderDialog({ closeLabel: 'Fermer' });
    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));

    const dialog = await screen.findByRole('dialog', { name: 'Profile' });

    expect(within(dialog).getByRole('button', { name: 'Fermer' })).toBeInTheDocument();
  });

  it('omits the close button when showCloseButton is false', async () => {
    renderDialog({ showCloseButton: false });
    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));

    const dialog = await screen.findByRole('dialog', { name: 'Profile' });

    expect(within(dialog).queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('renders in the portal container, with a panel for its body', async () => {
    const container = document.createElement('div');

    document.body.append(container);
    render(
      <Dialog defaultOpen>
        <Dialog.Content portalProps={{ container }}>
          <Dialog.Header>
            <Dialog.Title>Terms</Dialog.Title>
          </Dialog.Header>
          <Dialog.Panel>Long text</Dialog.Panel>
        </Dialog.Content>
      </Dialog>,
    );

    const dialog = await screen.findByRole('dialog', { name: 'Terms' });

    expect(container).toContainElement(dialog);
    expect(within(dialog).getByText('Long text')).toHaveAttribute('data-slot', 'dialog-panel');
    container.remove();
  });
});
