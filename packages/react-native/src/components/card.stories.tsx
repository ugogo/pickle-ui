import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { IconDots } from '@tabler/icons-react-native';

import { Button } from './button';
import { Card } from './card';
import { YStack } from './layout/y-stack';
import { Text } from './text';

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

/** Lay the header out as a row to put a button beside the title. */
export const WithAction: StoryDefinition = {
  render: () => (
    <Card className="max-w-sm">
      <Card.Header className="flex-row items-start">
        <YStack className="flex-1" gap={1.5}>
          <Card.Title>Team plan</Card.Title>
          <Card.Description>Billed monthly, renews on March 1.</Card.Description>
        </YStack>
        <Button accessibilityLabel="More options" size="icon" variant="ghost">
          <Button.Icon icon={IconDots} />
        </Button>
      </Card.Header>
      <Card.Content>
        <Text>8 seats, 6 in use.</Text>
      </Card.Content>
    </Card>
  ),
};
