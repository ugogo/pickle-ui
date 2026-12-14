import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Button } from '../Button';
import { Card } from '../Card';
import { type LayoutAlign, type LayoutGap } from '../helpers/layout';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Grid } from './Grid';

const meta = {
  component: Grid,
  title: 'components/Layout/Grid',
} satisfies Meta<typeof Grid>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const PLACEMENT_ROWS: { description: string; key: LayoutAlign; label: string }[] = [
  { description: 'Top, and leading edge with placeItems', key: 'start', label: 'Start' },
  { description: 'Middle of the cell', key: 'center', label: 'Center' },
  { description: 'Bottom, and trailing edge with placeItems', key: 'end', label: 'End' },
  {
    description: 'Top: an item fills its cell with flex-1',
    key: 'stretch',
    label: 'Stretch',
  },
];

const PLACEMENT_COLUMNS = [
  { description: 'Down the cell; the item fills its width', key: 'align', label: 'align' },
  { description: 'Across and down the cell', key: 'placeItems', label: 'placeItems' },
];

const FLOW_ROWS = [
  { description: 'flow="row" with columns={3}', key: 'row', label: 'Row' },
  { description: 'flow="column" with rows={2}', key: 'column', label: 'Column' },
];

// The keys are the `gap` values, on the 4px spacing scale.
const GAP_COLUMNS = [
  { description: '0px', key: '0', label: '0' },
  { description: '8px', key: '2', label: '2' },
  { description: '16px', key: '4', label: '4' },
  { description: '32px', key: '8', label: '8' },
];

// Five items: the empty sixth cell keeps its size.
function FlowCell({ column, row }: ComponentMatrixCellProps) {
  const byColumn = row.key === 'column';

  return (
    <Grid
      columns={byColumn ? undefined : 3}
      flow={byColumn ? 'column' : 'row'}
      gap={Number(column.key) as LayoutGap}
      rows={byColumn ? 2 : undefined}
    >
      {['1', '2', '3', '4', '5'].map((label) => (
        <Story.Item className="px-0 py-1" key={label}>
          {label}
        </Story.Item>
      ))}
    </Grid>
  );
}

function PlacementCell({ column, row }: ComponentMatrixCellProps) {
  const placement = row.key as LayoutAlign;

  return (
    <Grid
      align={column.key === 'align' ? placement : undefined}
      columns={2}
      gap={2}
      placeItems={column.key === 'placeItems' ? placement : undefined}
    >
      <Story.Item className="min-h-20 px-2">Tall</Story.Item>
      <Story.Item className="px-2">Short</Story.Item>
    </Grid>
  );
}

export const Default: StoryDefinition = {
  args: {
    children: (
      <>
        <Button variant="outline">Deploy</Button>
        <Button variant="outline">Roll back</Button>
        <Button variant="outline">View logs</Button>
        <Button variant="outline">Settings</Button>
      </>
    ),
    columns: 2,
    gap: 3,
  },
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Grid">
      <Story.Section title="Placement">
        <Story.Matrix
          Cell={PlacementCell}
          cellClassName="items-stretch"
          columns={PLACEMENT_COLUMNS}
          rows={PLACEMENT_ROWS}
        />
      </Story.Section>

      <Story.Section title="Flow and gap">
        <Story.Matrix
          Cell={FlowCell}
          cellClassName="items-stretch"
          columns={GAP_COLUMNS}
          rows={FLOW_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
