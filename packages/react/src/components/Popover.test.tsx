import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Popover, type PopoverContentProps } from './Popover';

function renderPopover(contentProps?: PopoverContentProps) {
  return render(
    <Popover modal>
      <Popover.Trigger>Share</Popover.Trigger>
      <Popover.Content {...contentProps}>
        <Popover.Header>
          <Popover.Title>Share this page</Popover.Title>
          <Popover.Description>Anyone with the link can view it.</Popover.Description>
        </Popover.Header>
        <Popover.Close>Done</Popover.Close>
      </Popover.Content>
    </Popover>,
  );
}

describe('Popover', () => {
  it('names and describes its popup from the title and the description', async () => {
    renderPopover();
    fireEvent.click(screen.getByRole('button', { name: 'Share' }));

    const popup = await screen.findByRole('dialog', { name: 'Share this page' });

    expect(popup).toHaveAccessibleDescription('Anyone with the link can view it.');
    expect(popup).toHaveAttribute('data-slot', 'popover-content');
    expect(screen.getByRole('heading', { name: 'Share this page' })).toHaveAttribute(
      'data-slot',
      'popover-title',
    );
  });

  it('closes from Popover.Close', async () => {
    renderPopover();
    fireEvent.click(screen.getByRole('button', { name: 'Share' }));

    const popup = await screen.findByRole('dialog');
    const close = within(popup).getByRole('button', { name: 'Done' });

    expect(close).toHaveAttribute('data-slot', 'popover-close');
    fireEvent.click(close);

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('renders in the portal container with an anchor and alignOffset', async () => {
    const container = document.createElement('div');
    const anchor = document.createElement('div');

    document.body.append(container, anchor);
    renderPopover({ alignOffset: 8, anchor, portalProps: { container } });
    fireEvent.click(screen.getByRole('button', { name: 'Share' }));

    const popup = await screen.findByRole('dialog');

    expect(container).toContainElement(popup);
    container.remove();
    anchor.remove();
  });
});
