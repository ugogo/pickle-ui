import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { Story } from './helpers/Story';
import { Tabs } from './Tabs';
import { Text } from './Text';

const meta = {
  component: Tabs,
  title: 'components/Tabs',
} satisfies Meta<typeof Tabs>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const LISTS = [
  'Weeknights',
  'Batch cooking',
  'Summer barbecue',
  'Vegetarian week',
  'Holidays',
  'Lunch boxes',
  'Quick breakfasts',
];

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

export const Vertical: StoryDefinition = {
  render: () => (
    <Tabs className="flex gap-4" defaultValue="activity" orientation="vertical">
      <Tabs.List aria-label="Project" className="w-40">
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

/** The list wraps onto several lines instead of scrolling sideways. */
export const Wrapping: StoryDefinition = {
  render: () => (
    <Tabs className="flex max-w-sm flex-col gap-4" defaultValue="members">
      <Tabs.List aria-label="Project" className="flex-wrap overflow-visible">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="members">Members</Tabs.Tab>
        <Tabs.Tab value="notifications">Notifications</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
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
      <Tabs.Panel value="notifications">
        <Text tone="muted">The notifications panel.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="settings">
        <Text tone="muted">The settings panel.</Text>
      </Tabs.Panel>
    </Tabs>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Tabs">
      <Story.Section title="Overflowing, activated on focus">
        <div className="max-w-sm">
          <Tabs className="flex flex-col gap-4" defaultValue="Holidays">
            <Tabs.List activateOnFocus aria-label="Meal lists">
              {LISTS.map((list) => (
                <Tabs.Tab key={list} value={list}>
                  {list}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {LISTS.map((list) => (
              <Tabs.Panel key={list} value={list}>
                <Text tone="muted">{list}</Text>
              </Tabs.Panel>
            ))}
          </Tabs>
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
