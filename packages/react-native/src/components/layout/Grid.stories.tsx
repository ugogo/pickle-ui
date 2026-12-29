import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { type LayoutAlign } from '@pickle-ui/core/styles/layout';

import { Card } from '../Card';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Grid } from './Grid';

const meta = {
  component: Grid,
  title: 'Layout/Grid',
} satisfies Meta<typeof Grid>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const PLACEMENT_ROWS: { description: string; key: LayoutAlign; label: string }[] = [
  { description: 'Top, and the leading edge with placeItems', key: 'start', label: 'Start' },
  { description: 'Middle of the cell', key: 'center', label: 'Center' },
  { description: 'Bottom, and the trailing edge with placeItems', key: 'end', label: 'End' },
  {
    description: 'Top: an item fills its cell with flex-1',
    key: 'stretch',
    label: 'Stretch',
  },
];

const PLACEMENT_COLUMNS = [
  { description: 'Down the cell: the item fills its width', key: 'align', label: 'align' },
  { description: 'Across and down the cell', key: 'placeItems', label: 'placeItems' },
];

function PlacementCell({ column, row }: ComponentMatrixCellProps) {
  const placement = row.key as LayoutAlign;

  return (
    <Grid
      align={column.key === 'align' ? placement : undefined}
      columns={2}
      gap={2}
      placeItems={column.key === 'placeItems' ? placement : undefined}
    >
      <Text className="border-border bg-muted min-h-20 rounded-sm border px-2 py-1" variant="small">
        Tall
      </Text>
      <Text className="border-border bg-muted rounded-sm border px-2 py-1" variant="small">
        Short
      </Text>
    </Grid>
  );
}

export const Default: StoryDefinition = {
  args: { columns: 2, gap: 4 },
  render: (args) => (
    <Grid {...args}>
      <Card>
        <Card.Header>
          <Card.Description>Members</Card.Description>
          <Card.Title>128</Card.Title>
        </Card.Header>
      </Card>
      <Card>
        <Card.Header>
          <Card.Description>Projects</Card.Description>
          <Card.Title>12</Card.Title>
        </Card.Header>
      </Card>
      <Card>
        <Card.Header>
          <Card.Description>Open tasks</Card.Description>
          <Card.Title>46</Card.Title>
        </Card.Header>
      </Card>
      <Card>
        <Card.Header>
          <Card.Description>Overdue</Card.Description>
          <Card.Title>3</Card.Title>
        </Card.Header>
      </Card>
    </Grid>
  ),
};

/** Items can't stretch to their cell's height on native: give them `flex-1`. */
export const EqualHeight: StoryDefinition = {
  render: () => (
    <Grid columns={2} gap={4}>
      <Card className="flex-1">
        <Card.Header>
          <Card.Title>Starter</Card.Title>
          <Card.Description>One project.</Card.Description>
        </Card.Header>
      </Card>
      <Card className="flex-1">
        <Card.Header>
          <Card.Title>Team</Card.Title>
          <Card.Description>Unlimited projects, shared with your whole workspace.</Card.Description>
        </Card.Header>
      </Card>
    </Grid>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Grid">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={PlacementCell}
          cellClassName="items-stretch"
          columns={PLACEMENT_COLUMNS}
          rows={PLACEMENT_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
