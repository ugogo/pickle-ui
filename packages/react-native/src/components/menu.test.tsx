import { PortalHost } from '@rn-primitives/portal';
import { fireEvent, render, screen } from '@testing-library/react-native';
import * as React from 'react';
import { Dimensions } from 'react-native';

import { Menu } from './menu';

const Glyph = () => null;

/** `@rn-primitives` shows the menu once it has measured it: the layout a device would report. */
async function layOut() {
  let element = screen.getByText('Rename', { includeHiddenElements: true }).parent;
  while (element && element.props.role !== 'menu') element = element.parent;

  await fireEvent(element!, 'layout', {
    nativeEvent: { layout: { height: 200, width: 200, x: 0, y: 0 } },
  });
}

async function openMenu(onRename?: () => void) {
  await render(<ViewMenu onRename={onRename} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Actions' }));
  await layOut();
}

function ViewMenu({ onRename = () => {} }: { onRename?: () => void }) {
  const [hasStatusBar, setStatusBar] = React.useState(true);
  const [theme, setTheme] = React.useState<'dark' | 'light'>('light');

  return (
    <>
      <Menu>
        <Menu.Trigger variant="outline">Actions</Menu.Trigger>
        <Menu.Content>
          <Menu.Item onPress={onRename}>Rename</Menu.Item>
          <Menu.Item variant="destructive">
            <Menu.Icon icon={Glyph} testID="destructive-icon" />
            Delete
          </Menu.Item>
          <Menu.CheckboxItem checked={hasStatusBar} onCheckedChange={setStatusBar}>
            <Menu.Icon icon={Glyph} testID="checkbox-icon" />
            Status bar
          </Menu.CheckboxItem>
          <Menu.RadioGroup onValueChange={setTheme} value={theme}>
            <Menu.RadioItem value="light">Light</Menu.RadioItem>
            <Menu.RadioItem value="dark">Dark</Menu.RadioItem>
          </Menu.RadioGroup>
          <Menu.Sub>
            <Menu.SubTrigger>
              <Menu.Icon icon={Glyph} testID="submenu-icon" />
              Invite users
            </Menu.SubTrigger>
            <Menu.SubContent>
              <Menu.Item>Email</Menu.Item>
            </Menu.SubContent>
          </Menu.Sub>
        </Menu.Content>
      </Menu>
      <PortalHost />
    </>
  );
}

describe('Menu', () => {
  it('scrolls in a popup no taller than the screen', async () => {
    await openMenu();
    const { height } = Dimensions.get('window');
    const ancestors = [];
    let element = screen.getByText('Rename').parent;

    while (element) {
      ancestors.push(element);
      element = element.parent;
    }

    const scroller = ancestors.findIndex(({ type }) => type === 'RCTScrollView');
    expect(scroller).toBeGreaterThan(-1);
    expect(ancestors[scroller + 1]).toHaveStyle({ maxHeight: height - 16 });
  });

  it('runs an item and closes', async () => {
    const onRename = jest.fn();
    await openMenu(onRename);

    await fireEvent.press(screen.getByRole('menuitem', { name: 'Rename' }));

    expect(onRename).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Rename', { includeHiddenElements: true })).toBeNull();
  });

  it('mutes the icons of plain rows only', async () => {
    await openMenu();

    const classOf = (id: string) =>
      screen.getByTestId(id, { includeHiddenElements: true }).props.className;

    expect(classOf('submenu-icon')).toContain('text-muted-foreground');
    expect(classOf('destructive-icon')).not.toContain('text-');
    expect(classOf('checkbox-icon')).not.toContain('text-');
  });

  it('styles the label of every kind of row through classNames', async () => {
    const classNames = { label: 'text-info' };

    await render(
      <>
        <Menu open>
          <Menu.Trigger>Actions</Menu.Trigger>
          <Menu.Content>
            <Menu.Item classNames={classNames}>Rename</Menu.Item>
            <Menu.CheckboxItem classNames={classNames}>Status bar</Menu.CheckboxItem>
            <Menu.RadioGroup>
              <Menu.RadioItem classNames={classNames} value="dark">
                Dark
              </Menu.RadioItem>
            </Menu.RadioGroup>
            <Menu.Sub>
              <Menu.SubTrigger classNames={classNames}>Invite users</Menu.SubTrigger>
            </Menu.Sub>
          </Menu.Content>
        </Menu>
        <PortalHost />
      </>,
    );
    await layOut();

    for (const label of ['Rename', 'Status bar', 'Dark', 'Invite users']) {
      const { className } = screen.getByText(label).props;
      expect(className).toContain('text-info');
      expect(className).not.toContain('text-popover-foreground');
    }
  });

  it('toggles a checkbox item and stays open', async () => {
    await openMenu();
    const item = screen.getByRole('checkbox', { name: 'Status bar' });

    expect(item).toBeChecked();

    await fireEvent.press(item);

    expect(screen.getByRole('checkbox', { name: 'Status bar' })).not.toBeChecked();
  });

  it('picks a radio item and stays open', async () => {
    await openMenu();

    await fireEvent.press(screen.getByRole('radio', { name: 'Dark' }));

    expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Light' })).not.toBeChecked();
  });

  it('opens a submenu in place', async () => {
    await openMenu();

    expect(screen.queryByText('Email')).toBeNull();

    await fireEvent.press(screen.getByRole('menuitem', { name: 'Invite users' }));

    expect(screen.getByRole('menuitem', { name: 'Email' })).toBeOnTheScreen();
  });

  it('follows open, without reporting the changes it was told', async () => {
    const onOpenChange = jest.fn();
    function Controlled({ open }: { open: boolean }) {
      return (
        <>
          <Menu onOpenChange={onOpenChange} open={open}>
            <Menu.Trigger variant="outline">Actions</Menu.Trigger>
            <Menu.Content>
              <Menu.Item>Rename</Menu.Item>
            </Menu.Content>
          </Menu>
          <PortalHost />
        </>
      );
    }
    await render(<Controlled open />);
    await layOut();

    expect(screen.getByRole('menuitem', { name: 'Rename' })).toBeOnTheScreen();

    await screen.rerender(<Controlled open={false} />);

    expect(screen.queryByText('Rename', { includeHiddenElements: true })).toBeNull();
    expect(onOpenChange).not.toHaveBeenCalled();
  });
});
