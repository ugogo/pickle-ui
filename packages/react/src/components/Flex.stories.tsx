import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './Button';
import { Card } from './Card';
import { Flex } from './Flex';
import { Story } from './helpers/Story';
import { Text } from './Text';

const meta = {
  component: Flex,
  title: 'components/Flex',
} satisfies Meta<typeof Flex>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

function Item({ children }: { children: string }) {
  return (
    <Flex
      align="center"
      className="bg-muted min-h-16 min-w-24 rounded-md border p-4"
      justify="center"
    >
      <Text>{children}</Text>
    </Flex>
  );
}

export const Default: StoryDefinition = {
  args: { align: 'center', gap: 4, justify: 'between' },
  render: (args) => (
    <Flex {...args}>
      <Text variant="h4">Team members</Text>
      <Flex gap={2}>
        <Button variant="outline">Export</Button>
        <Button>Invite</Button>
      </Flex>
    </Flex>
  ),
};

export const Column: StoryDefinition = {
  render: () => (
    <Flex align="start" className="max-w-sm" direction="column" gap={3}>
      <Text variant="h4">Delete project</Text>
      <Text tone="muted">This removes the project and its history for every member.</Text>
      <Button variant="destructive">Delete project</Button>
    </Flex>
  ),
};

export const Wrapping: StoryDefinition = {
  render: () => (
    <Flex className="max-w-sm" gap={2} wrap="wrap">
      {['Vegetarian', 'Under 30 minutes', 'Batch cooking', 'Gluten free', 'Kids', 'Dessert'].map(
        (filter) => (
          <Button key={filter} size="sm" variant="outline">
            {filter}
          </Button>
        ),
      )}
    </Flex>
  ),
};

/** A prop takes one value: a direction that changes at a breakpoint goes in `className`. */
export const Responsive: StoryDefinition = {
  render: () => (
    <Flex className="flex-col md:flex-row" gap={3}>
      <Card className="flex-1">
        <Card.Header>
          <Card.Title>Monthly</Card.Title>
          <Card.Description>Billed every month, cancel at any time.</Card.Description>
        </Card.Header>
      </Card>
      <Card className="flex-1">
        <Card.Header>
          <Card.Title>Yearly</Card.Title>
          <Card.Description>Billed once a year, two months free.</Card.Description>
        </Card.Header>
      </Card>
    </Flex>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Flex">
      <Story.Section title="Direction and spacing">
        <Flex direction="column" gap={3}>
          <Item>First</Item>
          <Item>Second</Item>
          <Item>Third</Item>
        </Flex>
      </Story.Section>

      <Story.Section title="Alignment and distribution">
        <Flex
          align="center"
          className="border-border min-h-40 rounded-md border border-dashed p-4"
          gap={4}
          justify="between"
        >
          <Item>Start</Item>
          <Item>Center</Item>
          <Item>End</Item>
        </Flex>
      </Story.Section>

      <Story.Section title="Wrapping">
        <Flex gap={3} wrap="wrap">
          {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((label) => (
            <Item key={label}>{label}</Item>
          ))}
        </Flex>
      </Story.Section>

      <Story.Section title="Responsive override">
        <Flex className="flex-col md:flex-row" gap={3}>
          <Item>Column on small screens</Item>
          <Item>Row from md</Item>
        </Flex>
      </Story.Section>
    </Story.Layout>
  ),
};
