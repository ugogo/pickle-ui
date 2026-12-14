import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './Button';
import { Story } from './helpers/Story';
import { Separator } from './Separator';
import { Text } from './Text';
import { YStack } from './YStack';

const meta = {
  component: YStack,
  title: 'components/YStack',
} satisfies Meta<typeof YStack>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

function Item({ children }: { children: string }) {
  return <Text className="bg-muted rounded-md border px-4 py-3">{children}</Text>;
}

export const Default: StoryDefinition = {
  args: { align: 'start', gap: 3 },
  render: (args) => (
    <YStack {...args}>
      <Text variant="h4">Invite your team</Text>
      <Text tone="muted">Members can edit every list in this workspace.</Text>
      <Button>Send invitations</Button>
    </YStack>
  ),
};

export const Centered: StoryDefinition = {
  render: () => (
    <YStack
      align="center"
      className="min-h-80 rounded-md border border-dashed p-4"
      gap={3}
      justify="center"
    >
      <Text variant="h4">No lists yet</Text>
      <Text tone="muted">Create a list to share it with your household.</Text>
      <Button>New list</Button>
    </YStack>
  ),
};

export const WithSeparators: StoryDefinition = {
  render: () => (
    <YStack className="max-w-sm" gap={3} separator>
      <Text>Groceries</Text>
      <Text>Chores</Text>
      <Text>Calendar</Text>
    </YStack>
  ),
};

/** A decorative separator of your own takes `aria-hidden`, as the default one does. */
export const CustomSeparator: StoryDefinition = {
  render: () => (
    <YStack
      className="max-w-sm"
      gap={3}
      separator={({ orientation }) => (
        <Separator aria-hidden className="bg-primary" orientation={orientation} />
      )}
    >
      <Text>Groceries</Text>
      <Text>Chores</Text>
      <Text>Calendar</Text>
    </YStack>
  ),
};

/** A stack is always a column: a direction that changes at a breakpoint goes in `className`. */
export const Responsive: StoryDefinition = {
  render: () => (
    <YStack className="md:flex-row" gap={3}>
      <Button variant="outline">Save as draft</Button>
      <Button>Publish</Button>
    </YStack>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="YStack">
      <Story.Section title="Vertical spacing">
        <YStack gap={3}>
          <Item>Heading</Item>
          <Item>Supporting content</Item>
          <Item>Actions</Item>
        </YStack>
      </Story.Section>

      <Story.Section title="Alignment">
        <YStack
          align="center"
          className="border-border rounded-md border border-dashed p-4"
          gap={3}
        >
          <Item>Narrow item</Item>
          <Item>Another item</Item>
        </YStack>
      </Story.Section>

      <Story.Section title="Distribution">
        <YStack
          className="border-border min-h-80 rounded-md border border-dashed p-4"
          justify="between"
        >
          <Item>Top</Item>
          <Item>Middle</Item>
          <Item>Bottom</Item>
        </YStack>
      </Story.Section>

      <Story.Section title="Separators">
        <YStack gap={3} separator>
          <Item>Groceries</Item>
          <Item>Chores</Item>
          <Item>Calendar</Item>
        </YStack>
      </Story.Section>

      <Story.Section title="Custom separators">
        <YStack
          gap={3}
          separator={({ orientation }) => (
            <Separator aria-hidden className="bg-primary" orientation={orientation} />
          )}
        >
          <Item>Groceries</Item>
          <Item>Chores</Item>
          <Item>Calendar</Item>
        </YStack>
      </Story.Section>

      <Story.Section title="Responsive override">
        <YStack className="md:flex-row" gap={3}>
          <Item>Vertical by default</Item>
          <Item>Horizontal from md</Item>
        </YStack>
      </Story.Section>
    </Story.Layout>
  ),
};
