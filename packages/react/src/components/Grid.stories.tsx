import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './Button';
import { Card } from './Card';
import { Grid } from './Grid';
import { Story } from './helpers/Story';
import { Text } from './Text';

const meta = {
  component: Grid,
  title: 'components/Grid',
} satisfies Meta<typeof Grid>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

function Item({ children }: { children: string }) {
  return (
    <Grid className="bg-muted min-h-20 rounded-md border p-4" placeItems="center">
      <Text>{children}</Text>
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

/** A prop takes one value: columns that change at a breakpoint go in `className`. */
export const Responsive: StoryDefinition = {
  render: () => (
    <Grid className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" gap={3}>
      {['Design', 'Engineering', 'Product', 'Support'].map((team) => (
        <Card key={team}>
          <Card.Header>
            <Card.Title>{team}</Card.Title>
            <Card.Description>4 members</Card.Description>
          </Card.Header>
        </Card>
      ))}
    </Grid>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Grid">
      <Story.Section title="Columns and gaps">
        <Grid columns={3} gap={4}>
          {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((label) => (
            <Item key={label}>{label}</Item>
          ))}
        </Grid>
      </Story.Section>

      <Story.Section title="Rows and column flow">
        <Grid columns={3} flow="column" gapX={4} gapY={2} rows={2}>
          {['A', 'B', 'C', 'D', 'E', 'F'].map((label) => (
            <Item key={label}>{label}</Item>
          ))}
        </Grid>
      </Story.Section>

      <Story.Section title="Placement">
        <Grid
          className="border-border min-h-72 rounded-md border border-dashed p-4"
          columns={2}
          gap={4}
          placeContent="center"
          placeItems="stretch"
        >
          <Item>Centered track</Item>
          <Item>Stretched item</Item>
        </Grid>
      </Story.Section>

      <Story.Section title="Responsive override">
        <Grid className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" gap={3}>
          {['One', 'Two', 'Three', 'Four'].map((label) => (
            <Item key={label}>{label}</Item>
          ))}
        </Grid>
      </Story.Section>
    </Story.Layout>
  ),
};
