import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../Button';
import { Card } from '../Card';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Flex, type FlexProps } from './Flex';

const meta = {
  component: Flex,
  title: 'components/Layout/Flex',
} satisfies Meta<typeof Flex>;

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

const DIRECTION_COLUMNS = [
  { description: 'flex-row, as without the prop', key: 'row', label: 'Row' },
  { description: 'flex-row-reverse', key: 'row-reverse', label: 'Row reverse' },
  { description: 'flex-col', key: 'column', label: 'Column' },
  { description: 'flex-col-reverse', key: 'column-reverse', label: 'Column reverse' },
];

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
    <Flex
      align={column.key as FlexProps['align']}
      className="border-border h-28 w-full rounded-md border border-dashed p-1"
      gap={1}
      justify={row.key as FlexProps['justify']}
    >
      {BOXES}
    </Flex>
  );
}

function GapCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Flex
      align="center"
      direction={column.key as FlexProps['direction']}
      gap={Number(row.key) as FlexProps['gap']}
    >
      {/* Two boxes, so that the widest gap fits the page. */}
      {BOXES.slice(0, 2)}
    </Flex>
  );
}

export const Default: StoryDefinition = {
  args: { align: 'center', gap: 4, justify: 'between', wrap: 'wrap' },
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
      <Story.Section title="Alignment and distribution">
        <Story.Matrix
          Cell={AlignCell}
          cellWidth="11rem"
          columns={ALIGN_COLUMNS}
          rows={JUSTIFY_ROWS}
        />
      </Story.Section>

      <Story.Section title="Gaps and directions">
        <Story.Matrix Cell={GapCell} columns={DIRECTION_COLUMNS} rows={GAP_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
};
