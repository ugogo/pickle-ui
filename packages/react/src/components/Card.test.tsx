import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Card } from './Card';

describe('Card', () => {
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

  it('keeps a small title a heading, and lets a class change its size', () => {
    render(
      <Card>
        <Card.Title>Account</Card.Title>
        <Card.Title size="sm">Notifications</Card.Title>
        <Card.Title className="text-lg" size="sm">
          Privacy
        </Card.Title>
      </Card>,
    );

    const medium = screen.getByRole('heading', { level: 3, name: 'Account' });
    const small = screen.getByRole('heading', { level: 3, name: 'Notifications' });

    expect(medium).toHaveAttribute('data-size', 'md');
    expect(medium).toHaveClass('text-h3');
    expect(small).toHaveAttribute('data-size', 'sm');
    expect(small).toHaveClass('text-sm', 'font-semibold');
    expect(small).not.toHaveClass('text-h3');
    expect(screen.getByRole('heading', { name: 'Privacy' })).not.toHaveClass('text-sm');
  });
});
