import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Button } from '../Button';
import { type LayoutAlign, type LayoutGap, type LayoutJustify } from '../helpers/layout';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Separator } from '../Separator';
import { Text } from '../Text';
import { YStack } from './YStack';

const meta = {
  component: YStack,
  title: 'components/Layout/YStack',
} satisfies Meta<typeof YStack>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const ALIGN_ROWS: { description: string; key: LayoutAlign; label: string }[] = [
  { description: 'align="start"', key: 'start', label: 'Start' },
  { description: 'align="center"', key: 'center', label: 'Center' },
  { description: 'align="end"', key: 'end', label: 'End' },
  { description: 'align="stretch"', key: 'stretch', label: 'Stretch' },
];

const JUSTIFY_COLUMNS: {
  description: string;
  key: LayoutJustify;
  label: string;
}[] = [
  { description: 'justify="start"', key: 'start', label: 'Start' },
  { description: 'justify="center"', key: 'center', label: 'Center' },
  { description: 'justify="end"', key: 'end', label: 'End' },
  { description: 'justify="between"', key: 'between', label: 'Between' },
  { description: 'justify="around"', key: 'around', label: 'Around' },
  { description: 'justify="evenly"', key: 'evenly', label: 'Evenly' },
];

// The keys are the `gap` values, on the 4px spacing scale.
const GAP_COLUMNS = [
  { description: '0px', key: '0', label: '0' },
  { description: '4px', key: '1', label: '1' },
  { description: '8px', key: '2', label: '2' },
  { description: '16px', key: '4', label: '4' },
  { description: '32px', key: '8', label: '8' },
];

const SEPARATOR_ROWS = [
  { description: 'Space only', key: 'default', label: 'Default' },
  {
    description: 'A line between items, the gap on each side',
    key: 'separator',
    label: 'Separator',
  },
];

function AlignCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <YStack
      align={row.key as LayoutAlign}
      className="border-border h-40 rounded-md border border-dashed p-2"
      gap={1}
      justify={column.key as LayoutJustify}
    >
      <Story.Item className="px-2 py-1">One</Story.Item>
      <Story.Item className="px-2 py-1">Two</Story.Item>
      <Story.Item className="px-2 py-1">Three</Story.Item>
    </YStack>
  );
}

function GapCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <YStack gap={Number(column.key) as LayoutGap} separator={row.key === 'separator'}>
      <Story.Item className="px-2 py-1">1</Story.Item>
      <Story.Item className="px-2 py-1">2</Story.Item>
      <Story.Item className="px-2 py-1">3</Story.Item>
    </YStack>
  );
}

export const Default: StoryDefinition = {
  args: { gap: 1 },
  render: (args) => (
    <YStack {...args}>
      <Text variant="h4">Weekly digest</Text>
      <Text tone="muted">A summary of your lists, every Monday.</Text>
    </YStack>
  ),
};

/** `separator` alone draws a `Separator`; a function draws its own, given the orientation. */
export const CustomSeparator: StoryDefinition = {
  render: () => (
    <YStack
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

/** A breakpoint class overrides the direction: the buttons sit in a row from `sm`. */
export const Responsive: StoryDefinition = {
  render: () => (
    <YStack className="sm:flex-row" gap={3}>
      <Button>Accept invite</Button>
      <Button variant="outline">Decline</Button>
    </YStack>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="YStack">
      <Story.Section title="Alignment and distribution">
        <Story.Matrix
          Cell={AlignCell}
          cellClassName="items-stretch"
          columns={JUSTIFY_COLUMNS}
          rows={ALIGN_ROWS}
        />
      </Story.Section>

      <Story.Section title="Gap and separator">
        <Story.Matrix Cell={GapCell} columns={GAP_COLUMNS} rows={SEPARATOR_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
};
