import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../Button';
import { Card } from '../Card';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Grid, type GridProps } from './Grid';

const meta = {
  component: Grid,
  title: 'components/Layout/Grid',
} satisfies Meta<typeof Grid>;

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
  { description: 'justify-start', key: 'start', label: 'Start' },
  { description: 'justify-center', key: 'center', label: 'Center' },
  { description: 'justify-end', key: 'end', label: 'End' },
  { description: 'justify-between', key: 'between', label: 'Between' },
  { description: 'justify-around', key: 'around', label: 'Around' },
  { description: 'justify-evenly', key: 'evenly', label: 'Evenly' },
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
    <Grid
      align={column.key as GridProps['align']}
      className="border-border h-28 w-full rounded-md border border-dashed p-1"
      flow="column"
      gap={1}
      justify={row.key as GridProps['justify']}
    >
      {BOXES}
    </Grid>
  );
}

export const Default: StoryDefinition = {
  args: { columns: 3, gap: 4 },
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
    </Grid>
  ),
};

/** `flow="column"` fills each column before the next, so `rows` sets where it breaks. */
export const ColumnFlow: StoryDefinition = {
  render: () => (
    <Grid columns={3} flow="column" gapX={4} gapY={2} rows={2}>
      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
        <Button key={day} variant="outline">
          {day}
        </Button>
      ))}
    </Grid>
  ),
};

export const Centered: StoryDefinition = {
  render: () => (
    <Grid
      className="min-h-72 rounded-md border border-dashed p-4"
      gap={3}
      placeContent="center"
      placeItems="center"
    >
      <Text variant="h4">No projects yet</Text>
      <Text tone="muted">Create a project to start tracking tasks.</Text>
      <Button>New project</Button>
    </Grid>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Grid">
      <Story.Section title="Alignment and distribution">
        <Story.Matrix
          Cell={AlignCell}
          cellWidth="11rem"
          columns={ALIGN_COLUMNS}
          rows={JUSTIFY_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
