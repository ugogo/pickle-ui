import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Tabs } from './Tabs';
import { Text } from './Text';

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
  props: { className?: string; disabled?: boolean };
}[] = [
  { key: 'default', label: 'Default', props: {} },
  { key: 'selected', label: 'Selected', props: {} },
  { key: 'hover', label: 'Hover', props: { className: 'pseudo-hover' } },
  { key: 'focus', label: 'Focus', props: { className: 'pseudo-focus-visible' } },
  { key: 'pressed', label: 'Pressed', props: { className: 'pseudo-active' } },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const TAB_ROWS = [
  { key: 'tab', label: 'Tab' },
  { key: 'count', label: 'With a count' },
];

function TabCell({ column, row }: ComponentMatrixCellProps<typeof STATE_COLUMNS>) {
  return (
    <Tabs value={column.key === 'selected' ? 'overview' : null}>
      <Tabs.List aria-label={column.label}>
        <Tabs.Tab value="overview" {...column.props}>
          Overview
          {row.key === 'count' && <Tabs.Count>12</Tabs.Count>}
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
      <Tabs.List aria-label={column.label}>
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
    <Tabs className="flex flex-col gap-4" defaultValue="overview">
      <Tabs.List aria-label="Project">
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
      <Tabs className="flex flex-col gap-4" onValueChange={setTab} value={tab}>
        <Tabs.List aria-label="Project">
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="activity">Activity</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="overview">
          <Text tone="muted">Three projects are on track for June.</Text>
        </Tabs.Panel>
        <Tabs.Panel value="activity">
          <Text tone="muted">Grace deployed version 1.4 an hour ago.</Text>
        </Tabs.Panel>
        <Text variant="small">Selected: {tab}</Text>
      </Tabs>
    );
  },
};

/** `activateOnFocus` selects a tab as soon as the arrow keys reach it. */
export const Vertical: StoryDefinition = {
  render: () => (
    <Tabs className="flex gap-4" defaultValue="activity" orientation="vertical">
      <Tabs.List activateOnFocus aria-label="Project" className="w-40">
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
