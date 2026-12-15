import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconDots } from '@tabler/icons-react';

import { Button } from './Button';
import { Card } from './Card';
import { Text } from './Text';

const meta = {
  component: Card,
  subcomponents: {
    'Card.Action': Card.Action,
    'Card.Content': Card.Content,
    'Card.Description': Card.Description,
    'Card.Footer': Card.Footer,
    'Card.Header': Card.Header,
    'Card.Title': Card.Title,
  },
  title: 'Content/Card',
} satisfies Meta<typeof Card>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

export const Default: StoryDefinition = {
  render: () => (
    <Card className="max-w-lg">
      <Card.Header>
        <Card.Title>Team plan</Card.Title>
        <Card.Description>Billed monthly, renews on March 1.</Card.Description>
        <Card.Action>
          <Button aria-label="More options" size="icon" variant="ghost">
            <IconDots aria-hidden="true" stroke={2} />
          </Button>
        </Card.Action>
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

/** `render` swaps the element: the root becomes a link. */
export const AsLink: StoryDefinition = {
  render: () => (
    <Card className="max-w-lg" render={<a href="#brine" />}>
      <Card.Header>
        <Card.Title>Brine dashboard</Card.Title>
        <Card.Description>Shipped 2 days ago</Card.Description>
      </Card.Header>
    </Card>
  ),
};
