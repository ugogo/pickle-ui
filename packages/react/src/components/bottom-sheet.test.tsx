import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BottomSheet, type BottomSheetContentProps } from './bottom-sheet';

async function openSheet() {
  fireEvent.click(screen.getByRole('button', { name: 'Open cart' }));
  return screen.findByRole('dialog', { name: 'Cart' });
}

function renderSheet(contentProps?: BottomSheetContentProps) {
  return render(
    <BottomSheet>
      <BottomSheet.Trigger>Open cart</BottomSheet.Trigger>
      <BottomSheet.Content {...contentProps}>
        <BottomSheet.Header>
          <BottomSheet.Title>Cart</BottomSheet.Title>
          <BottomSheet.Description>Review your items.</BottomSheet.Description>
        </BottomSheet.Header>
        <BottomSheet.Panel>Two items</BottomSheet.Panel>
        <BottomSheet.Footer>
          <BottomSheet.Close>Keep shopping</BottomSheet.Close>
        </BottomSheet.Footer>
      </BottomSheet.Content>
    </BottomSheet>,
  );
}

describe('BottomSheet', () => {
  it('opens from the trigger with an accessible name and description', async () => {
    renderSheet();

    const sheet = await openSheet();

    expect(sheet).toHaveAccessibleDescription('Review your items.');
    expect(sheet).toHaveAttribute('data-slot', 'bottom-sheet-content');
  });

  it('names every part it builds on Drawer with its own slot', async () => {
    renderSheet({ showCloseButton: true });
    const trigger = screen.getByRole('button', { name: 'Open cart' });

    const sheet = await openSheet();

    expect(trigger).toHaveAttribute('data-slot', 'bottom-sheet-trigger');
    for (const part of ['backdrop', 'title', 'header', 'description', 'panel', 'footer']) {
      expect(document.querySelector(`[data-slot=bottom-sheet-${part}]`)).toBeTruthy();
    }
    for (const name of ['Close', 'Keep shopping']) {
      expect(within(sheet).getByRole('button', { name })).toHaveAttribute(
        'data-slot',
        'bottom-sheet-close',
      );
    }
    expect(document.querySelector('[data-slot^=drawer-]')).toBeNull();
  });

  it('rises from the bottom with a hidden grab bar', async () => {
    renderSheet();

    const sheet = await openSheet();

    expect(sheet).toHaveAttribute('data-swipe-direction', 'down');
    expect(sheet.querySelector('[data-slot=bottom-sheet-bar]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('never closes on a swipe in the panel or the footer', async () => {
    renderSheet();

    const sheet = await openSheet();

    expect(within(sheet).getByText('Two items')).toHaveAttribute('data-base-ui-swipe-ignore');
    expect(sheet.querySelector('[data-slot=bottom-sheet-footer]')).toHaveAttribute(
      'data-base-ui-swipe-ignore',
    );
  });

  it.each([
    { defaultSnapPoint: '20rem', scrolls: false },
    { defaultSnapPoint: '40rem', scrolls: true },
  ])(
    'with snapPoints, lets a swipe in the panel move the sheet; it scrolls only at the top one ($defaultSnapPoint)',
    async ({ defaultSnapPoint, scrolls }) => {
      render(
        <BottomSheet defaultSnapPoint={defaultSnapPoint} snapPoints={['20rem', '40rem']}>
          <BottomSheet.Trigger>Open cart</BottomSheet.Trigger>
          <BottomSheet.Content>
            <BottomSheet.Title>Cart</BottomSheet.Title>
            <BottomSheet.Panel>Two items</BottomSheet.Panel>
          </BottomSheet.Content>
        </BottomSheet>,
      );

      const panel = within(await openSheet()).getByText('Two items');

      expect(panel).not.toHaveAttribute('data-base-ui-swipe-ignore');
      expect(panel.classList.contains('overflow-hidden')).toBe(!scrolls);
    },
  );

  it.each([{ defaultSnapPoint: null }, { snapPoint: null }])(
    'scrolls the panel of a sheet fully raised by a null snap point (%o)',
    async (props) => {
      render(
        <BottomSheet snapPoints={[0.5, 1]} {...props}>
          <BottomSheet.Trigger>Open cart</BottomSheet.Trigger>
          <BottomSheet.Content>
            <BottomSheet.Title>Cart</BottomSheet.Title>
            <BottomSheet.Panel>Two items</BottomSheet.Panel>
          </BottomSheet.Content>
        </BottomSheet>,
      );

      expect(within(await openSheet()).getByText('Two items')).not.toHaveClass('overflow-hidden');
    },
  );

  it('closes from BottomSheet.Close', async () => {
    renderSheet();

    const sheet = await openSheet();
    fireEvent.click(within(sheet).getByRole('button', { name: 'Keep shopping' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes from the close button, named with closeLabel', async () => {
    renderSheet({ closeLabel: 'Fermer', showCloseButton: true });

    const sheet = await openSheet();
    fireEvent.click(within(sheet).getByRole('button', { name: 'Fermer' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it("opens from a trigger outside it, through a Base UI drawer's handle", async () => {
    const handle = DrawerPrimitive.createHandle();
    render(
      <>
        <BottomSheet.Trigger handle={handle}>Open cart</BottomSheet.Trigger>
        <BottomSheet handle={handle}>
          <BottomSheet.Content>
            <BottomSheet.Title>Cart</BottomSheet.Title>
          </BottomSheet.Content>
        </BottomSheet>
      </>,
    );

    expect(await openSheet()).toBeInTheDocument();
  });

  it('renders in the portal container', async () => {
    const container = document.createElement('div');

    document.body.append(container);
    renderSheet({ portalProps: { container } });

    expect(container).toContainElement(await openSheet());
    container.remove();
  });
});
