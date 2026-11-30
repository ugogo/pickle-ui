import { act, fireEvent, render, screen } from '@testing-library/react';
import { checkPattern, settle } from '@ui-sdk/core/testing';
import { it } from 'vitest';

import { Menu } from './Menu';

// Base UI 1.5 left the trigger at aria-expanded="false" while open; this
// WAI-ARIA check catches that and the keyboard contract.
it('follows the WAI-ARIA menu button pattern', async () => {
  render(
    <Menu>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>Rename</Menu.Item>
        <Menu.Item>Duplicate</Menu.Item>
        <Menu.Item variant="destructive">Delete</Menu.Item>
      </Menu.Content>
    </Menu>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'Actions' }));
  await screen.findByRole('menu');
  await act(settle);

  await checkPattern(document.body, 'menu');
});
