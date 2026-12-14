import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Badge } from './Badge';
import { Button } from './Button';
import { Flex } from './Flex';
import { Story } from './helpers/Story';
import { Text } from './Text';

const meta = {
  component: Flex,
  title: 'components/Flex',
} satisfies Meta<typeof Flex>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

export const Default: StoryDefinition = {
  args: {
    align: 'center',
    children: (
      <>
        <Text className="flex-1" variant="h4">
          Team members
        </Text>
        <Button size="sm" variant="outline">
          Invite
        </Button>
      </>
    ),
    gap: 3,
  },
};

export const Column: StoryDefinition = {
  render: () => (
    <Flex direction="column" gap={1}>
      <Text variant="h4">Ada Lovelace</Text>
      <Text tone="muted">ada@example.com</Text>
      <Badge className="mt-1" variant="secondary">
        Admin
      </Badge>
    </Flex>
  ),
};

export const Wrap: StoryDefinition = {
  render: () => (
    <Flex className="max-w-64" gap={2} wrap="wrap">
      {['Design', 'Engineering', 'Marketing', 'Sales', 'Support', 'Finance'].map((team) => (
        <Badge key={team} variant="secondary">
          {team}
        </Badge>
      ))}
    </Flex>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Flex">
      <Story.Section title="Direction and spacing">
        <Flex direction="column" gap={3}>
          <Story.Item className="min-h-16">First</Story.Item>
          <Story.Item className="min-h-16">Second</Story.Item>
          <Story.Item className="min-h-16">Third</Story.Item>
        </Flex>
      </Story.Section>

      <Story.Section title="Alignment and distribution">
        <Flex
          align="center"
          className="border-border min-h-40 rounded-md border border-dashed p-4"
          gap={4}
          justify="between"
        >
          <Story.Item className="min-h-16 min-w-20">Start</Story.Item>
          <Story.Item className="min-h-16 min-w-20">Center</Story.Item>
          <Story.Item className="min-h-16 min-w-20">End</Story.Item>
        </Flex>
      </Story.Section>

      <Story.Section title="Wrapping">
        <Flex gap={3} wrap="wrap">
          {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((label) => (
            <Story.Item className="min-h-16 min-w-24" key={label}>
              {label}
            </Story.Item>
          ))}
        </Flex>
      </Story.Section>

      <Story.Section title="Responsive override">
        <Flex className="flex-col md:flex-row" gap={3}>
          <Story.Item className="min-h-16">Column on small screens</Story.Item>
          <Story.Item className="min-h-16">Row from md</Story.Item>
        </Flex>
      </Story.Section>
    </Story.Layout>
  ),
};
