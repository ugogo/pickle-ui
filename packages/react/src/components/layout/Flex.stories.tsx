import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../Button';
import { Card } from '../Card';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Flex, type FlexProps } from './Flex';

const meta = {
  component: Flex,
  title: 'Layout/Flex',
} satisfies Meta<typeof Flex>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const ALIGN_COLUMNS = [
  { description: 'align="start"', key: 'start', label: 'Start' },
  { description: 'align="center"', key: 'center', label: 'Center' },
  { description: 'align="end"', key: 'end', label: 'End' },
  { description: 'align="stretch"', key: 'stretch', label: 'Stretch' },
];

const JUSTIFY_ROWS = [
  { description: 'justify="start", as without the prop', key: 'start', label: 'Start' },
  { description: 'justify="center"', key: 'center', label: 'Center' },
  { description: 'justify="between"', key: 'between', label: 'Between' },
  { description: 'direction="column": align runs across', key: 'column', label: 'Column' },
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
      direction={row.key === 'column' ? 'column' : 'row'}
      gap={1}
      justify={row.key === 'column' ? 'start' : (row.key as FlexProps['justify'])}
    >
      {BOXES}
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

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Flex">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={AlignCell}
          cellWidth="11rem"
          columns={ALIGN_COLUMNS}
          rows={JUSTIFY_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
