import type { Meta, StoryObj } from '@storybook/react-vite';

import { DirectionProvider } from '@base-ui/react/direction-provider';
import {
  IconCreditCard,
  IconLogout,
  IconMail,
  IconMessage,
  IconSettings,
  IconUser,
  IconUserPlus,
} from '@tabler/icons-react';
import * as React from 'react';

import { Button } from './Button';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Menu, type MenuContentProps } from './Menu';
import { Text } from './Text';

const meta = {
  component: Menu,
  subcomponents: {
    'Menu.CheckboxItem': Menu.CheckboxItem,
    'Menu.Content': Menu.Content,
    'Menu.Group': Menu.Group,
    'Menu.GroupLabel': Menu.GroupLabel,
    'Menu.Icon': Menu.Icon,
    'Menu.Item': Menu.Item,
    'Menu.LinkItem': Menu.LinkItem,
    'Menu.RadioGroup': Menu.RadioGroup,
    'Menu.RadioItem': Menu.RadioItem,
    'Menu.Separator': Menu.Separator,
    'Menu.Shortcut': Menu.Shortcut,
    'Menu.Sub': Menu.Sub,
    'Menu.SubContent': Menu.SubContent,
    'Menu.SubTrigger': Menu.SubTrigger,
    'Menu.Trigger': Menu.Trigger,
  },
  title: 'Actions/Menu',
} satisfies Meta<typeof Menu>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const ALIGN_COLUMNS = [
  { description: 'Starts with the trigger, the default', key: 'start', label: 'Start' },
  { description: 'Centered on the trigger', key: 'center', label: 'Center' },
  { description: 'Ends with the trigger', key: 'end', label: 'End' },
];

const SIDE_ROWS = [
  { description: 'Below the trigger, the default', key: 'bottom', label: 'Bottom' },
  { description: 'Above the trigger', key: 'top', label: 'Top' },
  { description: 'Right of the trigger', key: 'right', label: 'Right' },
  { description: 'Left of the trigger', key: 'left', label: 'Left' },
];

const ITEM_COLUMNS = [
  { key: 'default', label: 'Default', props: {} },
  // Base UI sets the attribute on the item under the pointer or the keyboard's focus.
  { key: 'highlighted', label: 'Highlighted', props: { 'data-highlighted': '' } },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const ITEM_ROWS = [{ description: 'Every kind of item', key: 'items', label: 'Items' }];

function LongLabelMenu() {
  return (
    <Story.Frame className="flex h-36 w-full max-w-md justify-center pt-4">
      {(container) => (
        <Menu modal={false} open>
          <Menu.Trigger render={<Button variant="outline" />}>Open</Menu.Trigger>
          <Menu.Content align="center" className="w-52" portalProps={{ container }}>
            <Menu.Item>
              <Menu.Icon icon={IconUserPlus} />
              Invite everyone in the organization
              <Menu.Shortcut>⇧⌘I</Menu.Shortcut>
            </Menu.Item>
          </Menu.Content>
        </Menu>
      )}
    </Story.Frame>
  );
}

function MenuItemsCell({ column }: ComponentMatrixCellProps<typeof ITEM_COLUMNS>) {
  const { props } = column;

  return (
    <Story.Frame className="flex h-84 justify-center pt-4">
      {(container) => (
        <Menu modal={false} open>
          <Menu.Trigger render={<Button variant="outline" />}>Open</Menu.Trigger>
          <Menu.Content align="center" className="w-52" portalProps={{ container }}>
            <Menu.Group>
              <Menu.GroupLabel>Account</Menu.GroupLabel>
              <Menu.Item {...props}>
                <Menu.Icon icon={IconUser} />
                Profile
                <Menu.Shortcut>⇧⌘P</Menu.Shortcut>
              </Menu.Item>
              <Menu.Sub>
                <Menu.SubTrigger {...props}>
                  <Menu.Icon icon={IconUserPlus} />
                  Invite users
                </Menu.SubTrigger>
              </Menu.Sub>
            </Menu.Group>
            <Menu.Separator />
            <Menu.CheckboxItem checked {...props}>
              Status bar
            </Menu.CheckboxItem>
            <Menu.CheckboxItem checked={false} {...props}>
              Activity panel
            </Menu.CheckboxItem>
            <Menu.Separator />
            <Menu.RadioGroup value="dark">
              <Menu.RadioItem value="dark" {...props}>
                Dark
              </Menu.RadioItem>
            </Menu.RadioGroup>
            <Menu.Separator />
            <Menu.Item variant="destructive" {...props}>
              <Menu.Icon icon={IconLogout} />
              Log out
            </Menu.Item>
          </Menu.Content>
        </Menu>
      )}
    </Story.Frame>
  );
}

function MenuPositionCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Story.Frame className="flex h-72 items-center justify-center">
      {(container) => (
        <Menu modal={false} open>
          <Menu.Trigger render={<Button variant="outline" />}>Open</Menu.Trigger>
          <Menu.Content
            align={column.key as MenuContentProps['align']}
            className="min-w-24"
            portalProps={{ container }}
            side={row.key as MenuContentProps['side']}
          >
            <Menu.Item>Rename</Menu.Item>
            <Menu.Item>Copy</Menu.Item>
          </Menu.Content>
        </Menu>
      )}
    </Story.Frame>
  );
}

function RightToLeftMenu() {
  return (
    <DirectionProvider direction="rtl">
      <div className="w-full max-w-md" dir="rtl">
        <Story.Frame className="h-52">
          {(container) => (
            <Menu modal={false} open>
              <Menu.Trigger render={<Button variant="outline" />}>حسابي</Menu.Trigger>
              <Menu.Content className="w-44" portalProps={{ container }}>
                <Menu.Item>
                  <Menu.Icon icon={IconUser} />
                  الملف الشخصي
                </Menu.Item>
                <Menu.CheckboxItem checked>شريط الحالة</Menu.CheckboxItem>
                <Menu.Sub open>
                  <Menu.SubTrigger>
                    <Menu.Icon icon={IconUserPlus} />
                    دعوة
                  </Menu.SubTrigger>
                  <Menu.SubContent portalProps={{ container }}>
                    <Menu.Item>بريد</Menu.Item>
                    <Menu.Item>رسالة</Menu.Item>
                  </Menu.SubContent>
                </Menu.Sub>
              </Menu.Content>
            </Menu>
          )}
        </Story.Frame>
      </div>
    </DirectionProvider>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <Menu>
      <Menu.Trigger render={<Button variant="outline" />}>Actions</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>Rename</Menu.Item>
        <Menu.Item>Duplicate</Menu.Item>
        <Menu.Item disabled>Archive</Menu.Item>
        <Menu.Separator />
        <Menu.Item variant="destructive">Delete</Menu.Item>
      </Menu.Content>
    </Menu>
  ),
};

/** `Menu.LinkItem` goes to a page: give it an `href`, or a router's link in `render`. */
export const WithGroupsAndSubmenu: StoryDefinition = {
  render: () => (
    <Menu>
      <Menu.Trigger render={<Button variant="outline" />}>My account</Menu.Trigger>
      <Menu.Content className="w-56">
        <Menu.Group>
          <Menu.GroupLabel>Account</Menu.GroupLabel>
          <Menu.Item>
            <Menu.Icon icon={IconUser} />
            Profile
            <Menu.Shortcut>⇧⌘P</Menu.Shortcut>
          </Menu.Item>
          <Menu.LinkItem href="#billing">
            <Menu.Icon icon={IconCreditCard} />
            Billing
            <Menu.Shortcut>⌘B</Menu.Shortcut>
          </Menu.LinkItem>
          <Menu.Item>
            <Menu.Icon icon={IconSettings} />
            Settings
            <Menu.Shortcut>⌘,</Menu.Shortcut>
          </Menu.Item>
          <Menu.Sub>
            <Menu.SubTrigger>
              <Menu.Icon icon={IconUserPlus} />
              Invite users
            </Menu.SubTrigger>
            <Menu.SubContent>
              <Menu.Item>
                <Menu.Icon icon={IconMail} />
                Email
              </Menu.Item>
              <Menu.Item>
                <Menu.Icon icon={IconMessage} />
                Message
              </Menu.Item>
            </Menu.SubContent>
          </Menu.Sub>
        </Menu.Group>
        <Menu.Separator />
        <Menu.Item variant="destructive">
          <Menu.Icon icon={IconLogout} />
          Log out
          <Menu.Shortcut>⇧⌘Q</Menu.Shortcut>
        </Menu.Item>
      </Menu.Content>
    </Menu>
  ),
};

export const WithCheckboxAndRadioItems: StoryDefinition = {
  render: () => {
    const [hasStatusBar, setStatusBar] = React.useState(true);
    const [hasActivity, setActivity] = React.useState(false);
    const [theme, setTheme] = React.useState('system');

    return (
      <Menu>
        <Menu.Trigger render={<Button variant="outline" />}>View</Menu.Trigger>
        <Menu.Content className="w-56">
          <Menu.Group>
            <Menu.GroupLabel>Panels</Menu.GroupLabel>
            <Menu.CheckboxItem checked={hasStatusBar} onCheckedChange={setStatusBar}>
              Status bar
            </Menu.CheckboxItem>
            <Menu.CheckboxItem checked={hasActivity} onCheckedChange={setActivity}>
              Activity panel
            </Menu.CheckboxItem>
          </Menu.Group>
          <Menu.Separator />
          <Menu.RadioGroup onValueChange={setTheme} value={theme}>
            <Menu.GroupLabel>Theme</Menu.GroupLabel>
            <Menu.RadioItem value="light">Light</Menu.RadioItem>
            <Menu.RadioItem value="dark">Dark</Menu.RadioItem>
            <Menu.RadioItem value="system">System</Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Content>
      </Menu>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Menu">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={MenuItemsCell}
          cellClassName="p-0"
          cellWidth="15rem"
          columns={ITEM_COLUMNS}
          rows={ITEM_ROWS}
          title="Items"
        />
        <Story.Matrix
          Cell={MenuPositionCell}
          cellClassName="p-0"
          cellWidth="18rem"
          columns={ALIGN_COLUMNS}
          rows={SIDE_ROWS}
          title="Side and alignment"
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            A label too long for its row
          </Text>
          <LongLabelMenu />
        </div>
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            Right to left, with a submenu open
          </Text>
          <RightToLeftMenu />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
