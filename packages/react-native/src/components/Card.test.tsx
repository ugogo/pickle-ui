import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { Button } from './Button';
import { Card } from './Card';

describe('Card', () => {
  it('renders its compound parts', async () => {
    await render(
      <Card testID="card">
        <Card.Header>
          <Card.Title>Projects</Card.Title>
          <Card.Description>Everything in flight</Card.Description>
        </Card.Header>
        <Card.Content testID="content" />
        <Card.Footer testID="footer" />
      </Card>,
    );

    expect(screen.getByTestId('card')).toContainElement(
      screen.getByRole('header', { name: 'Projects' }),
    );
    expect(screen.getByText('Everything in flight')).toBeOnTheScreen();
    expect(screen.getByTestId('content')).toBeOnTheScreen();
    expect(screen.getByTestId('footer')).toBeOnTheScreen();
  });

  it('places Card.Action beside the title, in a fragment too', async () => {
    await render(
      <Card>
        <Card.Header testID="header">
          <Card.Title>Projects</Card.Title>
          <>
            <Card.Action>
              <Button size="sm" variant="outline">
                View all
              </Button>
            </Card.Action>
          </>
        </Card.Header>
      </Card>,
    );

    expect(screen.getByTestId('header')).toContainElement(
      screen.getByRole('button', { name: 'View all' }),
    );
    expect(screen.getByTestId('header')).toHaveProp(
      'className',
      expect.stringContaining('flex-row'),
    );
  });

  it('keeps no removed child when a fragment follows the title', async () => {
    const header = (hasBadge: boolean) => (
      <Card.Header>
        {hasBadge ? <Text>Beta</Text> : null}
        <Card.Title>Projects</Card.Title>
        <>
          <Card.Description>Four active</Card.Description>
          <Card.Action>
            <Text>All</Text>
          </Card.Action>
        </>
      </Card.Header>
    );
    const { rerender } = await render(header(true));

    await rerender(header(false));
    expect(screen.queryByText('Beta')).not.toBeOnTheScreen();
    expect(screen.getAllByText('Projects')).toHaveLength(1);
  });

  it('sets a header and footer further apart when nothing sits between them', async () => {
    const card = (content: React.ReactNode) => (
      <Card testID="card">
        <Card.Header>
          <Card.Title>Projects</Card.Title>
        </Card.Header>
        {content}
        <Card.Footer />
      </Card>
    );
    const apart = expect.stringContaining('gap-12');

    const { rerender } = await render(card(null));
    expect(screen.getByTestId('card')).toHaveProp('className', apart);

    await rerender(card(<Card.Content />));
    expect(screen.getByTestId('card')).not.toHaveProp('className', apart);
  });

  it('keeps space on both sides of a line on the header or footer', async () => {
    const card = (content: React.ReactNode) => (
      <Card>
        <Card.Header className="border-border border-b" testID="header">
          <Card.Title>Projects</Card.Title>
        </Card.Header>
        {content}
        <Card.Footer className="border-border border-t" testID="footer" />
      </Card>
    );

    const { rerender } = await render(card(<Card.Content />));
    expect(screen.getByTestId('header').props.className).toContain('mb-2 pb-4');
    expect(screen.getByTestId('footer').props.className).toContain('mt-2 pt-4');

    await rerender(card(null));
    expect(screen.getByTestId('header').props.className).toContain('-mb-6 pb-6');
    expect(screen.getByTestId('footer').props.className).toContain('-mt-6 pt-6');
  });
});
