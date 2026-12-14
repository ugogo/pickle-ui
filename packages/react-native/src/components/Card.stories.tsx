import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { IconArrowUpRight, IconDots } from '@tabler/icons-react-native';

import { useColorToken } from '../hooks/useColorToken';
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

/** Icons don't inherit a color on native: pass it with `useColorToken`. */
export const WithAction: StoryDefinition = {
  render: () => {
    const color = useColorToken('foreground');

    return (
      <Card className="max-w-sm">
        <Card.Header>
          <Card.Title>Project activity</Card.Title>
          <Card.Description>Changes made in the last week.</Card.Description>
          <Card.Action>
            <Button accessibilityLabel="More options" size="icon" variant="ghost">
              <IconDots color={color} size={16} strokeWidth={2} />
            </Button>
          </Card.Action>
        </Card.Header>
        <Card.Content className="gap-2">
          <Text variant="h1">1,284</Text>
          <Text tone="muted">Events across 8 active projects</Text>
        </Card.Content>
        <Card.Footer>
          <Button className="ml-auto" size="sm" variant="ghost">
            View report
            <IconArrowUpRight color={color} size={16} strokeWidth={2} />
          </Button>
        </Card.Footer>
      </Card>
    );
  },
};
