import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconDots } from '@tabler/icons-react';

import { Button } from './Button';
import { Card } from './Card';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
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

const LINK_COLUMNS = [
  { key: 'rest', label: 'Rest' },
  { description: 'pseudo-hover', key: 'hover', label: 'Hover' },
];

const LINK_ROWS = [{ description: 'On a link or a button', key: 'link', label: 'As a link' }];

function LinkCell({ column }: ComponentMatrixCellProps) {
  return (
    <Card
      className={column.key === 'hover' ? 'pseudo-hover' : undefined}
      render={<a href="#brine" />}
    >
      <Card.Header>
        <Card.Title>Brine dashboard</Card.Title>
        <Card.Description>Shipped 2 days ago</Card.Description>
      </Card.Header>
    </Card>
  );
}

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
        <YStack className="flex-1" gap={1.5}>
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

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Card">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={LinkCell} cellWidth="18rem" columns={LINK_COLUMNS} rows={LINK_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
