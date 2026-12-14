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
  title: 'components/Menu',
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

function AccountMenu({ label = 'My account' }: { label?: string }) {
  const [showStatusBar, setShowStatusBar] = React.useState(true);
  const [showActivity, setShowActivity] = React.useState(false);
  const [theme, setTheme] = React.useState('system');

  return (
    <Menu>
      <Menu.Trigger render={<Button variant="outline" />}>{label}</Menu.Trigger>
      <Menu.Content className="w-56">
        <Menu.Group>
          <Menu.GroupLabel>Account</Menu.GroupLabel>
          <Menu.Item>
            <IconUser />
            Profile
            <Menu.Shortcut>⇧⌘P</Menu.Shortcut>
          </Menu.Item>
          <Menu.Item>
            <IconCreditCard />
            Billing
            <Menu.Shortcut>⌘B</Menu.Shortcut>
          </Menu.Item>
          <Menu.Item>
            <IconSettings />
            Settings
            <Menu.Shortcut>⌘,</Menu.Shortcut>
          </Menu.Item>
          <Menu.Sub>
            <Menu.SubTrigger>
              <IconUserPlus />
              Invite users
            </Menu.SubTrigger>
            <Menu.SubContent>
              <Menu.Item>
                <IconMail />
                Email
              </Menu.Item>
              <Menu.Item>
                <IconMessage />
                Message
              </Menu.Item>
            </Menu.SubContent>
          </Menu.Sub>
        </Menu.Group>
        <Menu.Separator />
        <Menu.Group>
          <Menu.GroupLabel>View</Menu.GroupLabel>
          <Menu.CheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
            Status bar
          </Menu.CheckboxItem>
          <Menu.CheckboxItem checked={showActivity} onCheckedChange={setShowActivity}>
            Activity panel
          </Menu.CheckboxItem>
        </Menu.Group>
        <Menu.Separator />
        <Menu.Group>
          <Menu.GroupLabel>Theme</Menu.GroupLabel>
          <Menu.RadioGroup onValueChange={(value) => setTheme(value as string)} value={theme}>
            <Menu.RadioItem value="light">Light</Menu.RadioItem>
            <Menu.RadioItem value="dark">Dark</Menu.RadioItem>
            <Menu.RadioItem value="system">System</Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Group>
        <Menu.Separator />
        <Menu.Item variant="destructive">
          <IconLogout />
          Log out
          <Menu.Shortcut>⇧⌘Q</Menu.Shortcut>
        </Menu.Item>
      </Menu.Content>
    </Menu>
  );
}

function MenuPositionCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Menu>
      <Menu.Trigger render={<Button variant="outline" />}>Open</Menu.Trigger>
      <Menu.Content
        align={column.key as MenuContentProps['align']}
        side={row.key as MenuContentProps['side']}
      >
        <Menu.Item>Rename</Menu.Item>
        <Menu.Item>Duplicate</Menu.Item>
        <Menu.Item disabled>Archive</Menu.Item>
        <Menu.Separator />
        <Menu.Item variant="destructive">Delete</Menu.Item>
      </Menu.Content>
    </Menu>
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

export const WithGroupsAndSubmenu: StoryDefinition = {
  render: () => (
    <Menu>
      <Menu.Trigger render={<Button variant="outline" />}>My account</Menu.Trigger>
      <Menu.Content className="w-56">
        <Menu.Group>
          <Menu.GroupLabel>Account</Menu.GroupLabel>
          <Menu.Item>
            <IconUser />
            Profile
            <Menu.Shortcut>⇧⌘P</Menu.Shortcut>
          </Menu.Item>
          <Menu.Item>
            <IconCreditCard />
            Billing
            <Menu.Shortcut>⌘B</Menu.Shortcut>
          </Menu.Item>
          <Menu.Item>
            <IconSettings />
            Settings
            <Menu.Shortcut>⌘,</Menu.Shortcut>
          </Menu.Item>
          <Menu.Sub>
            <Menu.SubTrigger>
              <IconUserPlus />
              Invite users
            </Menu.SubTrigger>
            <Menu.SubContent>
              <Menu.Item>
                <IconMail />
                Email
              </Menu.Item>
              <Menu.Item>
                <IconMessage />
                Message
              </Menu.Item>
            </Menu.SubContent>
          </Menu.Sub>
        </Menu.Group>
        <Menu.Separator />
        <Menu.Item variant="destructive">
          <IconLogout />
          Log out
          <Menu.Shortcut>⇧⌘Q</Menu.Shortcut>
        </Menu.Item>
      </Menu.Content>
    </Menu>
  ),
};

export const WithCheckboxAndRadioItems: StoryDefinition = {
  render: () => {
    const [showStatusBar, setShowStatusBar] = React.useState(true);
    const [showActivity, setShowActivity] = React.useState(false);
    const [theme, setTheme] = React.useState('system');

    return (
      <Menu>
        <Menu.Trigger render={<Button variant="outline" />}>View</Menu.Trigger>
        <Menu.Content className="w-56">
          <Menu.Group>
            <Menu.GroupLabel>Panels</Menu.GroupLabel>
            <Menu.CheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
              Status bar
            </Menu.CheckboxItem>
            <Menu.CheckboxItem checked={showActivity} onCheckedChange={setShowActivity}>
              Activity panel
            </Menu.CheckboxItem>
          </Menu.Group>
          <Menu.Separator />
          <Menu.Group>
            <Menu.GroupLabel>Theme</Menu.GroupLabel>
            <Menu.RadioGroup onValueChange={(value) => setTheme(value as string)} value={theme}>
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Menu">
      <Story.Section title="Side and alignment">
        <Story.Matrix Cell={MenuPositionCell} columns={ALIGN_COLUMNS} rows={SIDE_ROWS} />
      </Story.Section>
      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            Right to left
          </Text>
          <DirectionProvider direction="rtl">
            <div dir="rtl">
              <AccountMenu label="Account (RTL)" />
            </div>
          </DirectionProvider>
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
