import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import * as React from 'react';

import { Badge } from './Badge';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { YStack } from './layout/YStack';
import { Tabs, type TabsTabProps } from './Tabs';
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
  { key: 'badge', label: 'With a badge' },
];

function TabCell({ column, row }: ComponentMatrixCellProps<typeof STATE_COLUMNS>) {
  return (
    <Tabs defaultValue={column.key === 'selected' ? 'overview' : undefined}>
      <Tabs.List accessibilityLabel={column.label}>
        <Tabs.Tab value="overview" {...column.props}>
          Overview
          {row.key === 'badge' ? (
            <Badge size="sm" variant="outline">
              12
            </Badge>
          ) : null}
        </Tabs.Tab>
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
      <YStack gap={4}>
        <Tabs className="gap-4" onValueChange={setTab} value={tab}>
          <Tabs.List accessibilityLabel="Project">
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="activity">Activity</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="overview">
            <Text tone="muted">The overview panel.</Text>
          </Tabs.Panel>
          <Tabs.Panel value="activity">
            <Text tone="muted">The activity panel.</Text>
          </Tabs.Panel>
        </Tabs>
        <Text variant="small">Selected: {tab}</Text>
      </YStack>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Tabs">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={TabCell} columns={STATE_COLUMNS} rows={TAB_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
