import type { Meta, StoryObj } from '@storybook/react-vite';

import { Story } from './helpers/Story';
import { Tabs } from './Tabs';
import { Text } from './Text';

const meta = {
  component: Tabs,
  parameters: { layout: 'fullscreen' },
  title: 'components/Tabs',
} satisfies Meta<typeof Tabs>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const SECTIONS = ['Overview', 'Activity', 'Members', 'Settings'];
const DISABLED_SECTION = 'Settings';
const LISTS = [
  'Weeknights',
  'Batch cooking',
  'Summer barbecue',
  'Vegetarian week',
  'Holidays',
  'Lunch boxes',
  'Quick breakfasts',
];

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-5xl" title="Tabs">
      <Story.Section title="Default">
        <Tabs className="flex flex-col gap-4" defaultValue="Overview">
          <Tabs.List aria-label="Project">
            {SECTIONS.map((section) => (
              <Tabs.Tab disabled={section === DISABLED_SECTION} key={section} value={section}>
                {section}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {SECTIONS.map((section) => (
            <Tabs.Panel key={section} value={section}>
              <Text tone="muted">The {section.toLowerCase()} panel.</Text>
            </Tabs.Panel>
          ))}
        </Tabs>
      </Story.Section>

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

      <Story.Section title="Wrapping">
        <div className="max-w-sm">
          <Tabs className="flex flex-col gap-4" defaultValue="Members">
            <Tabs.List aria-label="Project" className="flex-wrap overflow-visible">
              {SECTIONS.map((section) => (
                <Tabs.Tab key={section} value={section}>
                  {section}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {SECTIONS.map((section) => (
              <Tabs.Panel key={section} value={section}>
                <Text tone="muted">The {section.toLowerCase()} panel.</Text>
              </Tabs.Panel>
            ))}
          </Tabs>
        </div>
      </Story.Section>

      <Story.Section title="Vertical">
        <Tabs className="flex gap-4" defaultValue="Activity" orientation="vertical">
          <Tabs.List aria-label="Project" className="w-40">
            {SECTIONS.map((section) => (
              <Tabs.Tab className="justify-start" key={section} value={section}>
                {section}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {SECTIONS.map((section) => (
            <Tabs.Panel key={section} value={section}>
              <Text tone="muted">The {section.toLowerCase()} panel.</Text>
            </Tabs.Panel>
          ))}
        </Tabs>
      </Story.Section>
    </Story.Layout>
  ),
};
