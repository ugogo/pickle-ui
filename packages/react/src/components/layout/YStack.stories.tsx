import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../Button';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Separator } from '../Separator';
import { Text } from '../Text';
import { YStack, type YStackProps } from './YStack';

const meta = {
  component: YStack,
  title: 'components/Layout/YStack',
} satisfies Meta<typeof YStack>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const ALIGN_COLUMNS = [
  { description: 'items-start', key: 'start', label: 'Start' },
  { description: 'items-center', key: 'center', label: 'Center' },
  { description: 'items-end', key: 'end', label: 'End' },
  { description: 'Same as start in a column', key: 'baseline', label: 'Baseline' },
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

const SEPARATORS: Record<string, YStackProps['separator']> = {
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
    <YStack
      align={column.key as YStackProps['align']}
      className="border-border h-44 w-full rounded-md border border-dashed p-1"
      gap={1}
      justify={row.key as YStackProps['justify']}
    >
      {BOXES}
    </YStack>
  );
}

function GapCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <YStack gap={Number(row.key) as YStackProps['gap']} separator={SEPARATORS[column.key]}>
      {/* Two boxes, so that the widest gap fits the page. */}
      {BOXES.slice(0, 2)}
    </YStack>
  );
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

/**
 * `separator` alone draws the default one. A decorative separator of your own
 * takes `aria-hidden`, as the default one does.
 */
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
