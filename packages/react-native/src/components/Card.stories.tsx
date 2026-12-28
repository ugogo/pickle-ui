import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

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
    <Card className="max-w-sm">
      <Card.Header>
        <Card.Title>Weekly report</Card.Title>
        <Card.Description>Every project, every Monday.</Card.Description>
      </Card.Header>
      <Card.Content>
        <Text>A summary of deploys, incidents and open reviews, sent to your inbox.</Text>
      </Card.Content>
      <Card.Footer>
        <Button>Subscribe</Button>
      </Card.Footer>
    </Card>
  ),
};

/** Lay the header out as a row to put a button beside the title. */
export const WithAction: StoryDefinition = {
  render: () => (
    <Card className="max-w-sm">
      <Card.Header className="flex-row items-start">
        <YStack className="min-w-0 flex-1" gap={1.5}>
          <Card.Title>Weekly report</Card.Title>
          <Card.Description>Every project, every Monday.</Card.Description>
        </YStack>
        <Button size="sm" variant="outline">
          Preview
        </Button>
      </Card.Header>
      <Card.Content>
        <Text>A summary of deploys, incidents and open reviews, sent to your inbox.</Text>
      </Card.Content>
    </Card>
  ),
};
