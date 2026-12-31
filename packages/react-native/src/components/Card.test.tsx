import { render, screen } from '@testing-library/react-native';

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

  it('draws its title at 16px, and lets a class change its size', async () => {
    await render(
      <Card>
        <Card.Title>Account</Card.Title>
        <Card.Title className="text-2xl">Overview</Card.Title>
      </Card>,
    );

    expect(screen.getByText('Account').props.className).toContain('text-base');
    expect(screen.getByText('Account').props.className).not.toContain('text-h3');
    expect(screen.getByText('Overview').props.className).not.toContain('text-base');
  });
});
