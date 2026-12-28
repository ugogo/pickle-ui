import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { Badge } from './Badge';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Tabs } from './Tabs';
import { Text } from './Text';

const meta = {
  component: Tabs,
  subcomponents: {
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
  { key: 'badge', label: 'With a badge' },
];

function TabCell({ column, row }: ComponentMatrixCellProps<typeof STATE_COLUMNS>) {
  return (
    <Tabs value={column.key === 'selected' ? 'overview' : null}>
      <Tabs.List aria-label={column.label}>
        <Tabs.Tab value="overview" {...column.props}>
          Overview
          {row.key === 'badge' && (
            <Badge size="sm" variant="outline">
              12
            </Badge>
          )}
        </Tabs.Tab>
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
          <Badge size="sm" variant="outline">
            12
          </Badge>
        </Tabs.Tab>
        <Tabs.Tab value="members">
          Members
          <Badge size="sm" variant="outline">
            4
          </Badge>
        </Tabs.Tab>
        <Tabs.Tab disabled value="settings">
          Settings
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">
        <Text tone="muted">The overview panel.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="activity">
        <Text tone="muted">The activity panel.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="members">
        <Text tone="muted">The members panel.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="settings">
        <Text tone="muted">The settings panel.</Text>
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
          <Text tone="muted">The overview panel.</Text>
        </Tabs.Panel>
        <Tabs.Panel value="activity">
          <Text tone="muted">The activity panel.</Text>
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
        <Text tone="muted">The overview panel.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="activity">
        <Text tone="muted">The activity panel.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="members">
        <Text tone="muted">The members panel.</Text>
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
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
