import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, expectTypeOf, it, vi } from 'vitest';

import { Menu } from './menu';

describe('Menu', () => {
  it('opens on trigger click and calls item handlers', async () => {
    const onRename = vi.fn();

    render(
      <Menu>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Content>
          <Menu.Item onClick={onRename}>Rename</Menu.Item>
          <Menu.Item variant="destructive">Delete</Menu.Item>
        </Menu.Content>
      </Menu>,
    );

    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Actions' }));

    expect(await screen.findByRole('menu')).toHaveAttribute('data-slot', 'menu-content');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveAttribute(
      'data-variant',
      'destructive',
    );

    fireEvent.click(screen.getByRole('menuitem', { name: 'Rename' }));

    expect(onRename).toHaveBeenCalledTimes(1);
  });

  it('links to a page with the look of an item', () => {
    render(
      <Menu defaultOpen>
        <Menu.Trigger>Account</Menu.Trigger>
        <Menu.Content>
          <Menu.LinkItem className="text-info" href="/billing">
            Billing
          </Menu.LinkItem>
          <Menu.LinkItem render={<a href="/docs" />}>Docs</Menu.LinkItem>
        </Menu.Content>
      </Menu>,
    );

    const link = screen.getByRole('menuitem', { name: 'Billing' });
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/billing');
    expect(link).toHaveAttribute('data-slot', 'menu-link-item');
    expect(link).toHaveClass('data-highlighted:bg-accent', 'text-info');
    expect(screen.getByRole('menuitem', { name: 'Docs' })).toHaveAttribute('href', '/docs');
  });

  it('renders checkbox, radio, group and shortcut parts', () => {
    render(
      <Menu defaultOpen>
        <Menu.Trigger>View</Menu.Trigger>
        <Menu.Content>
          <Menu.Group>
            <Menu.GroupLabel>Panels</Menu.GroupLabel>
            <Menu.CheckboxItem defaultChecked>Status bar</Menu.CheckboxItem>
          </Menu.Group>
          <Menu.Separator />
          <Menu.RadioGroup defaultValue="dark">
            <Menu.RadioItem value="light">Light</Menu.RadioItem>
            <Menu.RadioItem value="dark">Dark</Menu.RadioItem>
          </Menu.RadioGroup>
          <Menu.Item>
            Settings
            <Menu.Shortcut>⌘,</Menu.Shortcut>
          </Menu.Item>
        </Menu.Content>
      </Menu>,
    );

    expect(screen.getByRole('menuitemcheckbox', { name: 'Status bar' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getByRole('menuitemradio', { name: 'Dark' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getByText('Panels')).toHaveAttribute('data-slot', 'menu-group-label');
    expect(screen.getByText('⌘,')).toHaveAttribute('data-slot', 'menu-shortcut');
  });

  it('hands back a picked radio value with its type', () => {
    function ThemeMenu() {
      const [theme, setTheme] = React.useState<'dark' | 'light'>('light');

      return (
        <Menu defaultOpen>
          <Menu.Trigger>Theme</Menu.Trigger>
          <Menu.Content>
            <Menu.RadioGroup
              onValueChange={(value) => {
                expectTypeOf(value).toEqualTypeOf<'dark' | 'light'>();
                setTheme(value);
              }}
              value={theme}
            >
              <Menu.RadioItem value="light">Light</Menu.RadioItem>
              <Menu.RadioItem value="dark">Dark</Menu.RadioItem>
            </Menu.RadioGroup>
          </Menu.Content>
        </Menu>
      );
    }

    render(<ThemeMenu />);
    const dark = screen.getByRole('menuitemradio', { name: 'Dark' });

    expect(dark).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(dark);
    expect(dark).toHaveAttribute('aria-checked', 'true');
  });

  it('opens a submenu from its sub trigger, on its inline end', async () => {
    render(
      <Menu defaultOpen>
        <Menu.Trigger>Share</Menu.Trigger>
        <Menu.Content>
          <Menu.Sub>
            <Menu.SubTrigger>Invite users</Menu.SubTrigger>
            <Menu.SubContent>
              <Menu.Item>Email</Menu.Item>
            </Menu.SubContent>
          </Menu.Sub>
        </Menu.Content>
      </Menu>,
    );

    const subTrigger = screen.getByRole('menuitem', { name: 'Invite users' });

    expect(subTrigger).toHaveAttribute('data-slot', 'menu-sub-trigger');

    fireEvent.click(subTrigger);

    const email = await screen.findByRole('menuitem', { name: 'Email' });

    expect(email.closest('[data-slot=menu-sub-content]')).toHaveAttribute(
      'data-side',
      'inline-end',
    );
  });

  it('applies a className function with the state of the part', () => {
    render(
      <Menu defaultOpen>
        <Menu.Trigger>View</Menu.Trigger>
        <Menu.Content>
          <Menu.CheckboxItem checked className={({ checked }) => (checked ? 'ps-4' : 'ps-6')}>
            Status bar
          </Menu.CheckboxItem>
        </Menu.Content>
      </Menu>,
    );

    const item = screen.getByRole('menuitemcheckbox', { name: 'Status bar' });

    expect(item).toHaveClass('ps-4', 'pe-8');
  });

  it('renders in the portal container', async () => {
    const container = document.createElement('div');

    document.body.append(container);
    render(
      <Menu defaultOpen>
        <Menu.Trigger>Share</Menu.Trigger>
        <Menu.Content portalProps={{ container }}>
          <Menu.Item>Copy link</Menu.Item>
        </Menu.Content>
      </Menu>,
    );

    expect(container).toContainElement(await screen.findByRole('menuitem', { name: 'Copy link' }));
    container.remove();
  });
});
