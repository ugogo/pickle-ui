import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Alert } from './Alert';

describe('Alert', () => {
  it('renders the title, description and variant', () => {
    render(
      <Alert data-testid="alert" variant="warning">
        <Alert.Icon>
          <svg />
        </Alert.Icon>
        <Alert.Title>Trial ending soon</Alert.Title>
        <Alert.Description>Add a payment method.</Alert.Description>
        <Alert.Action>
          <button type="button">Upgrade</button>
        </Alert.Action>
      </Alert>,
    );

    const alert = screen.getByTestId('alert');

    expect(alert).toHaveAttribute('data-slot', 'alert');
    expect(alert).toHaveAttribute('data-variant', 'warning');
    expect(screen.getByText('Trial ending soon')).toHaveAttribute('data-slot', 'alert-title');
    expect(screen.getByText('Add a payment method.')).toHaveAttribute(
      'data-slot',
      'alert-description',
    );
    expect(screen.getByRole('button', { name: 'Upgrade' })).toBeInTheDocument();
    expect(alert.querySelector('[data-slot="alert-icon"]')).toHaveAttribute('aria-hidden', 'true');
  });

  it('gives its title and description a look of their own, without a `Text` variant', () => {
    render(
      <Alert>
        <Alert.Title>Compact title</Alert.Title>
        <Alert.Description>Compact description</Alert.Description>
      </Alert>,
    );

    for (const text of ['Compact title', 'Compact description']) {
      const el = screen.getByText(text);
      expect(el).toHaveClass('text-sm');
      expect(el).not.toHaveAttribute('data-variant');
    }
  });

  it('applies the weight and truncate of its title and description', () => {
    render(
      <Alert>
        <Alert.Title>Default</Alert.Title>
        <Alert.Title weight="bold">Bold</Alert.Title>
        <Alert.Title truncate>Truncated title</Alert.Title>
        <Alert.Description truncate>Truncated</Alert.Description>
        <Alert.Description weight="bold">Bold description</Alert.Description>
      </Alert>,
    );

    expect(screen.getByText('Default')).toHaveClass('font-medium');
    expect(screen.getByText('Bold')).toHaveClass('font-semibold');
    expect(screen.getByText('Bold')).not.toHaveClass('font-medium');
    expect(screen.getByText('Truncated')).toHaveClass('line-clamp-1');
    expect(screen.getByText('Truncated')).not.toHaveClass('flex');
    expect(screen.getByText('Truncated title')).toHaveClass('line-clamp-1');
    expect(screen.getByText('Bold description')).toHaveClass('font-semibold');
  });

  it('lays its parts out by its own width', () => {
    render(
      <Alert data-testid="alert">
        <Alert.Title>Notice</Alert.Title>
      </Alert>,
    );

    const content = screen.getByText('Notice').parentElement;
    expect(screen.getByTestId('alert')).toHaveClass('@container');
    expect(content).toHaveAttribute('data-slot', 'alert-content');
    expect(content).toHaveClass('grid');
  });

  it('has no live role by default', () => {
    render(
      <Alert>
        <Alert.Title>Notice</Alert.Title>
      </Alert>,
    );

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByText('Notice').closest('[data-slot=alert]')).toHaveAttribute(
      'data-variant',
      'default',
    );
  });
});
