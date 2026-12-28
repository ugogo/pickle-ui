import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Card } from './Card';

describe('Card', () => {
  it('renders its parts', () => {
    render(
      <Card data-testid="card">
        <Card.Header>
          <Card.Title>Account</Card.Title>
          <Card.Action>Edit</Card.Action>
        </Card.Header>
        <Card.Content>Ada Lovelace</Card.Content>
        <Card.Footer>Saved today</Card.Footer>
      </Card>,
    );

    expect(screen.getByText('Edit')).toHaveAttribute('data-slot', 'card-action');
    expect(screen.getByText('Ada Lovelace')).toHaveAttribute('data-slot', 'card-content');
    expect(screen.getByText('Saved today')).toHaveAttribute('data-slot', 'card-footer');
  });

  it('places Card.Action beside the title and description, in a fragment too', () => {
    render(
      <Card.Header data-testid="header">
        <Card.Title>Projects</Card.Title>
        <>
          <Card.Action>Edit</Card.Action>
          <Card.Description>Four active</Card.Description>
        </>
      </Card.Header>,
    );

    const [text, action] = screen.getByTestId('header').children;

    expect(text).toHaveTextContent('ProjectsFour active');
    expect(action).toBe(screen.getByText('Edit'));
  });

  it('renders its root, title and description on the elements passed to render', () => {
    render(
      <Card render={<a href="/projects/brine" />}>
        <Card.Header>
          <Card.Title render={(props) => <h2 {...props} />}>Brine dashboard</Card.Title>
          <Card.Description render={<div />}>Shipped</Card.Description>
        </Card.Header>
      </Card>,
    );

    expect(screen.getByRole('link')).toHaveAttribute('data-slot', 'card');
    expect(screen.getByRole('heading', { level: 2, name: 'Brine dashboard' })).toHaveAttribute(
      'data-slot',
      'card-title',
    );
    expect(screen.getByText('Shipped').tagName).toBe('DIV');
  });

  it('writes the text variant attributes of its title and description, as Text does', () => {
    render(
      <Card>
        <Card.Title truncate>Account</Card.Title>
        <Card.Description weight="bold">Manage your profile.</Card.Description>
      </Card>,
    );

    const title = screen.getByRole('heading', { name: 'Account' });
    const description = screen.getByText('Manage your profile.');

    expect(title).toHaveAttribute('data-variant', 'h3');
    expect(title).toHaveAttribute('data-truncate', '');
    expect(description).toHaveAttribute('data-tone', 'muted');
    expect(description).toHaveAttribute('data-weight', 'bold');
  });

  it('applies the truncate and weight of its title', () => {
    render(
      <Card.Title truncate weight="normal">
        Account
      </Card.Title>,
    );

    const title = screen.getByRole('heading', { name: 'Account' });

    expect(title).toHaveClass('truncate', 'font-normal');
    expect(title).not.toHaveClass('text-balance');
  });
});
