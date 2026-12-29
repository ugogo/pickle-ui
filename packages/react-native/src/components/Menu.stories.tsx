import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import {
  IconCreditCard,
  IconLogout,
  IconMail,
  IconMessage,
  IconSettings,
  IconUser,
  IconUserPlus,
} from '@tabler/icons-react-native';
import * as React from 'react';
import { View } from 'react-native';

import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Menu, type MenuContentProps, type MenuItemProps } from './Menu';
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

// No `left` or `right`: a native menu opens above or below its trigger.
const SIDE_ROWS = [
  { description: 'Below the trigger, the default', key: 'bottom', label: 'Bottom' },
  { description: 'Above the trigger', key: 'top', label: 'Top' },
];

const ITEM_COLUMNS: { key: string; label: string; props: Partial<MenuItemProps> }[] = [
  { key: 'default', label: 'Default', props: {} },
  // The class draws the `active:` styles in the browser, the prop the ones set from JavaScript.
  {
    key: 'pressed',
    label: 'Pressed',
    props: { className: 'pseudo-active', testOnly_pressed: true },
  },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const ITEM_ROWS = [{ description: 'Every kind of item', key: 'items', label: 'Items' }];

function LongLabelMenu() {
  return (
    <Story.Frame className="h-36 w-full max-w-md items-center pt-4">
      {(portalProps) => (
        <Menu open>
          <Menu.Trigger variant="outline">Open</Menu.Trigger>
          {/* Below the fold, the browser would flip it over its trigger, out of the frame. */}
          <Menu.Content
            align="center"
            avoidCollisions={false}
            className="w-52"
            onInteractOutside={(event) => event.preventDefault()}
            portalProps={portalProps}
          >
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

// The cells ignore presses and focus outside, or each menu that opens closes the one before it.
function MenuItemsCell({ column }: ComponentMatrixCellProps<typeof ITEM_COLUMNS>) {
  const { props } = column;

  return (
    <Story.Frame className="h-84 items-center pt-4">
      {(portalProps) => (
        <Menu open>
          <Menu.Trigger variant="outline">Open</Menu.Trigger>
          {/* Centered, as the web's menu shifts to stay in the frame and this one doesn't. */}
          <Menu.Content
            align="center"
            className="w-52"
            onInteractOutside={(event) => event.preventDefault()}
            portalProps={portalProps}
          >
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
    <Story.Frame className="h-72 items-center justify-center">
      {(portalProps) => (
        <Menu open>
          <Menu.Trigger variant="outline">Open</Menu.Trigger>
          <Menu.Content
            align={column.key as MenuContentProps['align']}
            className="min-w-24"
            onInteractOutside={(event) => event.preventDefault()}
            portalProps={portalProps}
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

export const Default: StoryDefinition = {
  render: () => (
    <Menu>
      <Menu.Trigger className="self-start" variant="outline">
        Actions
      </Menu.Trigger>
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

/**
 * `Menu.Icon` colors the icon for its row, and a `text-*` class changes it.
 * On a phone, the submenu opens in place, under its trigger.
 */
export const WithGroupsAndSubmenu: StoryDefinition = {
  render: () => (
    <Menu>
      <Menu.Trigger className="self-start" variant="outline">
        My account
      </Menu.Trigger>
      <Menu.Content className="w-56">
        <Menu.Group>
          <Menu.GroupLabel>Account</Menu.GroupLabel>
          <Menu.Item>
            <Menu.Icon icon={IconUser} />
            Profile
            <Menu.Shortcut>⇧⌘P</Menu.Shortcut>
          </Menu.Item>
          <Menu.Item>
            <Menu.Icon icon={IconCreditCard} />
            Billing
            <Menu.Shortcut>⌘B</Menu.Shortcut>
          </Menu.Item>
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
        <Menu.Trigger className="self-start" variant="outline">
          View
        </Menu.Trigger>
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
          <Menu.Group>
            <Menu.GroupLabel>Theme</Menu.GroupLabel>
            <Menu.RadioGroup onValueChange={setTheme} value={theme}>
              <Menu.RadioItem value="light">Light</Menu.RadioItem>
              <Menu.RadioItem value="dark">Dark</Menu.RadioItem>
              <Menu.RadioItem value="system">System</Menu.RadioItem>
            </Menu.RadioGroup>
          </Menu.Group>
        </Menu.Content>
      </Menu>
    );
  },
};

// No `Edge cases`: the web's right-to-left menu needs Radix's direction provider, which
// `@rn-primitives` doesn't expose. A native app flips as a whole, through `I18nManager`.
export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Menu">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={MenuItemsCell}
          cellClassName="p-0"
          cellWidth={240}
          columns={ITEM_COLUMNS}
          rows={ITEM_ROWS}
          title="Items"
        />
        <Story.Matrix
          Cell={MenuPositionCell}
          cellClassName="p-0"
          cellWidth={288}
          columns={ALIGN_COLUMNS}
          rows={SIDE_ROWS}
          title="Side and alignment"
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <View className="gap-3">
          <Text tone="muted" variant="small">
            A label too long for its row
          </Text>
          <LongLabelMenu />
        </View>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
