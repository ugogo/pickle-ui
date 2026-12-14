import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Badge } from '../Badge';
import { Button } from '../Button';
import { type LayoutAlign, type LayoutGap, type LayoutJustify } from '../helpers/layout';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { XStack } from './XStack';

const meta = {
  component: XStack,
  title: 'components/Layout/XStack',
} satisfies Meta<typeof XStack>;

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
    <XStack
      align={row.key as LayoutAlign}
      className="border-border h-28 rounded-md border border-dashed p-2"
      gap={1}
      justify={column.key as LayoutJustify}
    >
      <Story.Item className="px-2 py-1">1</Story.Item>
      <Story.Item className="px-2 py-2.5">2</Story.Item>
      <Story.Item className="px-2 py-4">3</Story.Item>
    </XStack>
  );
}

function GapCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <XStack gap={Number(column.key) as LayoutGap} separator={row.key === 'separator'}>
      <Story.Item className="px-2 py-1">1</Story.Item>
      <Story.Item className="px-2 py-1">2</Story.Item>
      <Story.Item className="px-2 py-1">3</Story.Item>
    </XStack>
  );
}

export const Default: StoryDefinition = {
  args: { align: 'center', gap: 3 },
  render: (args) => (
    <XStack {...args}>
      <Text>Ada Lovelace</Text>
      <Badge variant="secondary">Admin</Badge>
    </XStack>
  ),
};

export const WithSeparator: StoryDefinition = {
  render: () => (
    <XStack gap={3} separator>
      <Text>Groceries</Text>
      <Text>Chores</Text>
      <Text>Calendar</Text>
    </XStack>
  ),
};

/** A breakpoint class overrides the direction: the buttons stack below `sm`. */
export const Responsive: StoryDefinition = {
  render: () => (
    <XStack className="max-sm:flex-col" gap={3}>
      <Button variant="outline">Cancel</Button>
      <Button>Save changes</Button>
    </XStack>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="XStack">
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
