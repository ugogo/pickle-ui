import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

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
    <Card className="max-w-sm">
      <Card.Header>
        <Card.Title>Weekly report</Card.Title>
        <Card.Description>Every project, every Monday.</Card.Description>
        <Card.Action>
          <Button size="sm" variant="outline">
            Preview
          </Button>
        </Card.Action>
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
