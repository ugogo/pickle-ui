import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import * as React from 'react';

import { type ComponentMatrixCellProps, Story } from './helpers/story';
import { YStack } from './layout/y-stack';
import { Tabs, type TabsTabProps } from './tabs';
import { Text } from './text';

const meta = {
  component: Tabs,
  subcomponents: {
    'Tabs.Count': Tabs.Count,
    'Tabs.List': Tabs.List,
    'Tabs.Panel': Tabs.Panel,
    'Tabs.Tab': Tabs.Tab,
  },
  title: 'Actions/Tabs',
} satisfies Meta<typeof Tabs>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS: {
  key: string;
  label: string;
  props: Partial<TabsTabProps>;
}[] = [
  { key: 'default', label: 'Default', props: {} },
  { key: 'selected', label: 'Selected', props: {} },
  // The class draws the `active:` styles in the browser, the prop the ones set from JavaScript.
  {
    key: 'pressed',
    label: 'Pressed',
    props: { className: 'pseudo-active', testOnly_pressed: true },
  },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const TAB_ROWS = [
  { key: 'tab', label: 'Tab' },
  { key: 'count', label: 'With a count' },
];

function TabCell({ column, row }: ComponentMatrixCellProps<typeof STATE_COLUMNS>) {
  return (
    <Tabs defaultValue={column.key === 'selected' ? 'overview' : undefined}>
      <Tabs.List accessibilityLabel={column.label}>
        <Tabs.Tab value="overview" {...column.props}>
          Overview
          {row.key === 'count' ? <Tabs.Count>12</Tabs.Count> : null}
        </Tabs.Tab>
      </Tabs.List>
    </Tabs>
  );
}

const OVERFLOW_COLUMNS = [
  { key: 'overview', label: 'First selected' },
  { key: 'members', label: 'Middle selected' },
  { key: 'billing', label: 'Last selected' },
];

const OVERFLOW_ROWS = [{ key: 'overflow', label: 'More tabs than fit' }];

function OverflowCell({ column }: ComponentMatrixCellProps<typeof OVERFLOW_COLUMNS>) {
  return (
    <Tabs className="w-60" defaultValue={column.key}>
      <Tabs.List accessibilityLabel={column.label}>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="members">Members</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
        <Tabs.Tab value="billing">Billing</Tabs.Tab>
      </Tabs.List>
    </Tabs>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <Tabs className="gap-4" defaultValue="overview">
      <Tabs.List accessibilityLabel="Project">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">
          Activity
          <Tabs.Count>12</Tabs.Count>
        </Tabs.Tab>
        <Tabs.Tab value="members">
          Members
          <Tabs.Count>4</Tabs.Count>
        </Tabs.Tab>
        <Tabs.Tab disabled value="settings">
          Settings
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">
        <Text tone="muted">Three projects are on track for June.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="activity">
        <Text tone="muted">Grace deployed version 1.4 an hour ago.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="members">
        <Text tone="muted">Ada, Alan, Grace and Linus can edit this project.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="settings">
        <Text tone="muted">Only admins can change the settings.</Text>
      </Tabs.Panel>
    </Tabs>
  ),
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [tab, setTab] = React.useState('activity');

    return (
      <YStack gap={4}>
        <Tabs className="gap-4" onValueChange={setTab} value={tab}>
          <Tabs.List accessibilityLabel="Project">
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="activity">Activity</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="overview">
            <Text tone="muted">Three projects are on track for June.</Text>
          </Tabs.Panel>
          <Tabs.Panel value="activity">
            <Text tone="muted">Grace deployed version 1.4 an hour ago.</Text>
          </Tabs.Panel>
        </Tabs>
        <Text variant="small">Selected: {tab}</Text>
      </YStack>
    );
  },
};

export const Vertical: StoryDefinition = {
  render: () => (
    <Tabs className="flex-row gap-4" defaultValue="activity" orientation="vertical">
      <Tabs.List accessibilityLabel="Project" className="w-40">
        <Tabs.Tab className="justify-start" value="overview">
          Overview
        </Tabs.Tab>
        <Tabs.Tab className="justify-start" value="activity">
          Activity
        </Tabs.Tab>
        <Tabs.Tab className="justify-start" value="members">
          Members
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">
        <Text tone="muted">Three projects are on track for June.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="activity">
        <Text tone="muted">Grace deployed version 1.4 an hour ago.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="members">
        <Text tone="muted">Ada, Alan, Grace and Linus can edit this project.</Text>
      </Tabs.Panel>
    </Tabs>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Tabs">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={TabCell} columns={STATE_COLUMNS} rows={TAB_ROWS} />
      </Story.Section>
      <Story.Section title="Edge cases">
        <Story.Matrix Cell={OverflowCell} columns={OVERFLOW_COLUMNS} rows={OVERFLOW_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
