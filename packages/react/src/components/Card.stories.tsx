import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconArrowUpRight, IconDots } from '@tabler/icons-react';

import { Button } from './Button';
import { Card } from './Card';
import { Text } from './Text';

const meta = {
  component: Card,
  title: 'components/Card',
} satisfies Meta<typeof Card>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

export const Default: StoryDefinition = {
  render: () => (
    <Card className="max-w-lg">
      <Card.Header>
        <Card.Title>Team plan</Card.Title>
        <Card.Description>Billed monthly, renews on March 1.</Card.Description>
      </Card.Header>
      <Card.Content>
        <Text>8 seats, 6 in use.</Text>
      </Card.Content>
      <Card.Footer>
        <Button variant="outline">Manage plan</Button>
      </Card.Footer>
    </Card>
  ),
};

export const WithAction: StoryDefinition = {
  render: () => (
    <Card className="max-w-lg">
      <Card.Header>
        <Card.Title>Project activity</Card.Title>
        <Card.Description>Changes made in the last week.</Card.Description>
        <Card.Action>
          <Button aria-label="More options" size="icon" variant="ghost">
            <IconDots aria-hidden="true" stroke={2} />
          </Button>
        </Card.Action>
      </Card.Header>
      <Card.Content className="space-y-2">
        <Text variant="h1">1,284</Text>
        <Text tone="muted">Events across 8 active projects</Text>
      </Card.Content>
      <Card.Footer>
        <Button className="ml-auto" size="sm" variant="ghost">
          View report
          <IconArrowUpRight aria-hidden="true" stroke={2} />
        </Button>
      </Card.Footer>
    </Card>
  ),
};

export const WithoutContent: StoryDefinition = {
  render: () => (
    <Card className="max-w-lg">
      <Card.Header>
        <Card.Title>Invite your team</Card.Title>
        <Card.Description>Members can view and edit every project.</Card.Description>
      </Card.Header>
      <Card.Footer>
        <Button>Send invites</Button>
      </Card.Footer>
    </Card>
  ),
};

/** `render` swaps the element: the root becomes a link, the title an `h2` (`h3` by default). */
export const AsLink: StoryDefinition = {
  render: () => (
    <Card className="max-w-lg" render={<a href="#brine" />}>
      <Card.Header>
        <Card.Title render={<h2 />}>Brine dashboard</Card.Title>
        <Card.Description>Shipped 2 days ago</Card.Description>
      </Card.Header>
    </Card>
  ),
};
