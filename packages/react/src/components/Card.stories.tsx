import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconDots } from '@tabler/icons-react';

import { Button } from './Button';
import { Card } from './Card';
import { YStack } from './layout/YStack';
import { Text } from './Text';

const meta = {
  component: Card,
  subcomponents: {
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

/** Lay the header out as a row to put a button beside the title. */
export const WithAction: StoryDefinition = {
  render: () => (
    <Card className="max-w-lg">
      <Card.Header className="flex-row items-start">
        <YStack className="min-w-0 flex-1" gap={1.5}>
          <Card.Title>Team plan</Card.Title>
          <Card.Description>Billed monthly, renews on March 1.</Card.Description>
        </YStack>
        <Button aria-label="More options" size="icon" variant="ghost">
          <Button.Icon icon={IconDots} />
        </Button>
      </Card.Header>
      <Card.Content>
        <Text>8 seats, 6 in use.</Text>
      </Card.Content>
    </Card>
  ),
};
