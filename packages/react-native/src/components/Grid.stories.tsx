import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Button } from './Button';
import { Card } from './Card';
import { Grid } from './Grid';
import { Story } from './helpers/Story';

const meta = {
  component: Grid,
  title: 'components/Grid',
} satisfies Meta<typeof Grid>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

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
      <Story.Section title="Columns and gaps">
        <Grid columns={3} gap={4}>
          {['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'].map((label) => (
            <Story.Item className="min-h-20" key={label}>
              {label}
            </Story.Item>
          ))}
        </Grid>
      </Story.Section>

      <Story.Section title="Rows and column flow">
        <Grid flow="column" gapX={4} gapY={2} rows={2}>
          {['A', 'B', 'C', 'D', 'E', 'F'].map((label) => (
            <Story.Item className="min-h-20" key={label}>
              {label}
            </Story.Item>
          ))}
        </Grid>
      </Story.Section>

      <Story.Section title="Placement">
        <Grid
          className="border-border rounded-md border border-dashed p-4"
          columns={3}
          gap={4}
          placeItems="center"
        >
          <Story.Item className="min-h-40">Tall item</Story.Item>
          <Story.Item>Centered</Story.Item>
          <Story.Item className="flex-1">Full height</Story.Item>
        </Grid>
      </Story.Section>
    </Story.Layout>
  ),
};
