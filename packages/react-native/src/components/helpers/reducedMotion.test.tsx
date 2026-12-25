import { PortalHost } from '@rn-primitives/portal';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo, StyleSheet } from 'react-native';

import { Dialog } from '../Dialog';

// Alone in its file: the module reads the setting once, and here a dialog must be what asks for it.
it('opens the first dialog without scaling when the system asks for less motion', async () => {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
  await render(
    <>
      <Dialog>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Content testID="popup">
          <Dialog.Title>Edit profile</Dialog.Title>
        </Dialog.Content>
      </Dialog>
      <PortalHost />
    </>,
  );

  await fireEvent.press(screen.getByRole('button', { name: 'Open' }));

  expect(StyleSheet.flatten(screen.getByTestId('popup').props.style)).toMatchObject({
    transform: [{ scale: 1 }],
  });
});
