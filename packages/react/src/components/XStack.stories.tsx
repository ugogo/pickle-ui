import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { Button } from './Button';
import { Story } from './helpers/Story';
import { Text } from './Text';
import { XStack } from './XStack';

const meta = {
  component: XStack,
  title: 'components/XStack',
} satisfies Meta<typeof XStack>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

function Item({ children }: { children: string }) {
  return <Text className="bg-muted rounded-md border px-4 py-3">{children}</Text>;
}

export const Default: StoryDefinition = {
  args: { align: 'center', gap: 3 },
  render: (args) => (
    <XStack {...args}>
      <Avatar>
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar>
      <div>
        <Text>Ada Lovelace</Text>
        <Text tone="muted" variant="small">
          ada@example.com
        </Text>
      </div>
      <Badge variant="success">Active</Badge>
    </XStack>
  ),
};

export const SpaceBetween: StoryDefinition = {
  render: () => (
    <XStack align="center" className="rounded-md border p-4" justify="between">
      <Button variant="ghost">Cancel</Button>
      <Button>Save changes</Button>
    </XStack>
  ),
};

export const Wrapping: StoryDefinition = {
  render: () => (
    <XStack className="max-w-xs" gap={2} wrap="wrap">
      {['Design', 'Engineering', 'Product', 'Research', 'Support'].map((team) => (
        <Badge key={team} variant="secondary">
          {team}
        </Badge>
      ))}
    </XStack>
  ),
};

/** `separator` also takes a function that returns the node to put between two children. */
export const WithSeparators: StoryDefinition = {
  render: () => (
    <XStack gap={3} separator>
      <Text>Groceries</Text>
      <Text>Chores</Text>
      <Text>Calendar</Text>
    </XStack>
  ),
};

/** A stack is always a row: a direction that changes at a breakpoint goes in `className`. */
export const Responsive: StoryDefinition = {
  render: () => (
    <XStack className="max-sm:flex-col" gap={3}>
      <Button variant="outline">Save as draft</Button>
      <Button>Publish</Button>
    </XStack>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="XStack">
      <Story.Section title="Horizontal spacing">
        <XStack align="center" gap={3}>
          <Item>Avatar</Item>
          <Item>Profile details</Item>
          <Item>Status</Item>
        </XStack>
      </Story.Section>

      <Story.Section title="Distribution">
        <XStack
          align="center"
          className="border-border rounded-md border border-dashed p-4"
          justify="between"
        >
          <Item>Leading action</Item>
          <Item>Trailing action</Item>
        </XStack>
      </Story.Section>

      <Story.Section title="Wrapping">
        <XStack gap={2} wrap="wrap">
          {['Design', 'Engineering', 'Product', 'Research', 'Support'].map((label) => (
            <Item key={label}>{label}</Item>
          ))}
        </XStack>
      </Story.Section>

      <Story.Section title="Separators">
        <XStack gap={3} separator>
          <Item>Groceries</Item>
          <Item>Chores</Item>
          <Item>Calendar</Item>
        </XStack>
      </Story.Section>

      <Story.Section title="Responsive override">
        <XStack className="max-sm:flex-col" gap={3}>
          <Item>Horizontal by default</Item>
          <Item>Vertical below sm</Item>
        </XStack>
      </Story.Section>
    </Story.Layout>
  ),
};
