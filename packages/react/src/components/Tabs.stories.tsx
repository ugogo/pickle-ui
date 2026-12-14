import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { Tabs } from './Tabs';
import { Text } from './Text';

const meta = {
  component: Tabs,
  title: 'components/Tabs',
} satisfies Meta<typeof Tabs>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

export const Default: StoryDefinition = {
  render: () => (
    <Tabs className="flex flex-col gap-4" defaultValue="overview">
      <Tabs.List aria-label="Project">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="members">Members</Tabs.Tab>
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
