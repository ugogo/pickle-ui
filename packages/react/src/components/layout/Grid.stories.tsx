import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card } from '../Card';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Grid, type GridProps } from './Grid';

const meta = {
  component: Grid,
  title: 'Layout/Grid',
} satisfies Meta<typeof Grid>;

export default meta;
type Placement = NonNullable<GridProps['align']>;

type StoryDefinition = StoryObj<typeof meta>;

const PLACEMENT_ROWS: { description: string; key: Placement; label: string }[] = [
  { description: 'Top, and the leading edge with placeItems', key: 'start', label: 'Start' },
  { description: 'Middle of the cell', key: 'center', label: 'Center' },
  { description: 'Bottom, and the trailing edge with placeItems', key: 'end', label: 'End' },
  { description: 'Fills the cell, as without the prop', key: 'stretch', label: 'Stretch' },
];

const PLACEMENT_COLUMNS = [
  { description: 'Down the cell: the item fills its width', key: 'align', label: 'align' },
  { description: 'Across and down the cell', key: 'placeItems', label: 'placeItems' },
];

function PlacementCell({ column, row }: ComponentMatrixCellProps) {
  const placement = row.key as Placement;

  return (
    <Grid
      align={column.key === 'align' ? placement : undefined}
      className="w-full"
      columns={2}
      gap={2}
      placeItems={column.key === 'placeItems' ? placement : undefined}
    >
      <Text className="bg-muted min-h-20 rounded-sm border px-2 py-1" variant="small">
        Tall
      </Text>
      <Text className="bg-muted rounded-sm border px-2 py-1" variant="small">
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

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Grid">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={PlacementCell} columns={PLACEMENT_COLUMNS} rows={PLACEMENT_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
