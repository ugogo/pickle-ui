import { BottomSheet as ExpoBottomSheet, Host, RNHostView } from '@expo/ui';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Dimensions, Platform } from 'react-native';

import { BottomSheet, type BottomSheetContentProps, type BottomSheetProps } from './bottom-sheet';

async function renderBottomSheet({
  contentProps,
  ...props
}: BottomSheetProps & { contentProps?: BottomSheetContentProps } = {}) {
  await render(
    <BottomSheet {...props}>
      <BottomSheet.Trigger>Open cart</BottomSheet.Trigger>
      <BottomSheet.Content {...contentProps}>
        <BottomSheet.Header>
          <BottomSheet.Title>Cart</BottomSheet.Title>
          <BottomSheet.Description>Review your items.</BottomSheet.Description>
        </BottomSheet.Header>
        <BottomSheet.Panel>
          <BottomSheet.Description>Two items</BottomSheet.Description>
        </BottomSheet.Panel>
        <BottomSheet.Footer>
          <BottomSheet.Close>Keep shopping</BottomSheet.Close>
        </BottomSheet.Footer>
      </BottomSheet.Content>
    </BottomSheet>,
  );
}

describe('BottomSheet', () => {
  afterEach(() => jest.restoreAllMocks());

  it('opens from the trigger', async () => {
    await renderBottomSheet();

    expect(screen.queryByText('Cart')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Open cart' }));

    expect(screen.getByRole('heading', { name: 'Cart' })).toBeOnTheScreen();
    expect(screen.getByText('Review your items.')).toBeOnTheScreen();
    expect(screen.getByText('Two items')).toBeOnTheScreen();
  });

  it('closes from BottomSheet.Close', async () => {
    const onOpenChange = jest.fn();
    await renderBottomSheet({ defaultOpen: true, onOpenChange });

    await fireEvent.press(screen.getByRole('button', { name: 'Keep shopping' }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByText('Cart')).not.toBeOnTheScreen();
  });

  it('closes when the sheet is dismissed', async () => {
    const onOpenChange = jest.fn();
    await renderBottomSheet({ defaultOpen: true, onOpenChange });

    await fireEvent(screen.getByTestId('bottom-sheet'), 'accessibilityEscape');

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByText('Cart')).not.toBeOnTheScreen();
  });

  it('has no close button by default', async () => {
    await renderBottomSheet({ defaultOpen: true });

    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeOnTheScreen();
  });

  it('closes from the close button when showCloseButton is set', async () => {
    await renderBottomSheet({
      contentProps: { showCloseButton: true },
      defaultOpen: true,
    });

    await fireEvent.press(screen.getByRole('button', { name: 'Close' }));

    expect(screen.queryByText('Cart')).not.toBeOnTheScreen();
  });

  it('names the close button with closeLabel', async () => {
    await renderBottomSheet({
      contentProps: { closeLabel: 'Fermer', showCloseButton: true },
      defaultOpen: true,
    });

    expect(screen.getByRole('button', { name: 'Fermer' })).toBeOnTheScreen();
  });

  it('follows the open prop when controlled', async () => {
    const onOpenChange = jest.fn();
    await renderBottomSheet({ onOpenChange, open: false });

    await fireEvent.press(screen.getByRole('button', { name: 'Open cart' }));

    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByText('Cart')).not.toBeOnTheScreen();
  });

  it('sizes the sheet to its content by default', async () => {
    await renderBottomSheet({ defaultOpen: true });

    expect(jest.mocked(ExpoBottomSheet).mock.lastCall?.[0]).toMatchObject({
      snapPoints: undefined,
    });
  });

  it('rests the sheet at its snap points, fractions and heights', async () => {
    await renderBottomSheet({ defaultOpen: true, snapPoints: [0.9, 320] });

    expect(jest.mocked(ExpoBottomSheet).mock.lastCall?.[0]).toMatchObject({
      snapPoints: [{ fraction: 0.9 }, { height: 320 }],
    });
  });

  it('reads an empty list as no snap points', async () => {
    await renderBottomSheet({ defaultOpen: true, snapPoints: [] });

    expect(jest.mocked(ExpoBottomSheet).mock.lastCall?.[0]).toMatchObject({
      snapPoints: undefined,
    });
    expect(jest.mocked(RNHostView).mock.lastCall?.[0]).toMatchObject({
      matchContents: { vertical: true },
    });
  });

  it('gives Android the largest snap point as the content height', async () => {
    jest.replaceProperty(Platform, 'OS', 'android');
    await renderBottomSheet({ defaultOpen: true, snapPoints: [0.5, 320] });

    const { children, matchContents } = jest.mocked(RNHostView).mock.lastCall![0];
    expect(matchContents).toEqual({ vertical: true });
    expect((children as React.ReactElement<{ style: unknown }>).props.style).toEqual([
      {
        height: Math.max(Dimensions.get('window').height * 0.5, 320),
      },
      undefined,
    ]);
    expect(jest.mocked(ExpoBottomSheet).mock.lastCall?.[0]).toMatchObject({
      contentPadding: 0,
    });
  });

  it('hosts the sheet at the window’s width on iOS, so its text wraps', async () => {
    jest.replaceProperty(Platform, 'OS', 'ios');
    await renderBottomSheet({ defaultOpen: true });

    expect(jest.mocked(Host).mock.lastCall?.[0]).toMatchObject({
      style: { position: 'absolute', width: Dimensions.get('window').width },
    });
  });
});
