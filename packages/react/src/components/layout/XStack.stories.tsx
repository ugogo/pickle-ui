import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from '../Avatar';
import { Badge } from '../Badge';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Separator } from '../Separator';
import { Text } from '../Text';
import { XStack, type XStackProps } from './XStack';

const meta = {
  component: XStack,
  title: 'components/Layout/XStack',
} satisfies Meta<typeof XStack>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const ALIGN_COLUMNS = [
  { description: 'items-start', key: 'start', label: 'Start' },
  { description: 'items-center', key: 'center', label: 'Center' },
  { description: 'items-end', key: 'end', label: 'End' },
  { description: 'items-baseline', key: 'baseline', label: 'Baseline' },
  { description: 'items-stretch', key: 'stretch', label: 'Stretch' },
];

const JUSTIFY_ROWS = [
  { description: 'justify-start, as without the prop', key: 'start', label: 'Start' },
  { description: 'justify-center', key: 'center', label: 'Center' },
  { description: 'justify-end', key: 'end', label: 'End' },
  { description: 'justify-between', key: 'between', label: 'Between' },
  { description: 'justify-around', key: 'around', label: 'Around' },
  { description: 'justify-evenly', key: 'evenly', label: 'Evenly' },
];

const GAP_ROWS = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10, 12, 16].map((gap) => ({
  description: `${gap * 4}px`,
  key: String(gap),
  label: `gap={${gap}}`,
}));

const SEPARATOR_COLUMNS = [
  { description: 'No separator prop', key: 'none', label: 'None' },
  { description: 'separator draws a decorative Separator', key: 'default', label: 'Default' },
  { description: 'separator as a function that returns the node', key: 'custom', label: 'Custom' },
];

const SEPARATORS: Record<string, XStackProps['separator']> = {
  custom: ({ orientation }) => (
    <Separator aria-hidden className="bg-primary" orientation={orientation} />
  ),
  default: true,
  none: false,
};

/** Three boxes of different sizes, so that each alignment draws differently. */
const BOXES = [
  <Text className="bg-muted rounded-sm border px-2 py-1" key="1" variant="small">
    1
  </Text>,
  <Text className="bg-muted rounded-sm border px-4 pt-4 pb-1" key="2" variant="small">
    2
  </Text>,
  <Text className="bg-muted rounded-sm border px-3 pt-2 pb-3" key="3" variant="small">
    3
  </Text>,
];

function AlignCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <XStack
      align={column.key as XStackProps['align']}
      className="border-border h-28 w-full rounded-md border border-dashed p-1"
      gap={1}
      justify={row.key as XStackProps['justify']}
    >
      {BOXES}
    </XStack>
  );
}

function GapCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <XStack gap={Number(row.key) as XStackProps['gap']} separator={SEPARATORS[column.key]}>
      {/* Two boxes, so that the widest gap fits the page. */}
      {BOXES.slice(0, 2)}
    </XStack>
  );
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="XStack">
      <Story.Section title="Alignment and distribution">
        <Story.Matrix
          Cell={AlignCell}
          cellWidth="11rem"
          columns={ALIGN_COLUMNS}
          rows={JUSTIFY_ROWS}
        />
      </Story.Section>

      <Story.Section title="Gaps and separators">
        <Story.Matrix Cell={GapCell} columns={SEPARATOR_COLUMNS} rows={GAP_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
};
