import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Switch } from './Switch';

describe('Switch', () => {
  it('renders a switch wired to its label', () => {
    render(<Switch label="Notifications" />);
    expect(screen.getByRole('switch', { name: 'Notifications' })).toBeInTheDocument();
  });

  it('mutes the label that follows a disabled switch', () => {
    render(<Switch disabled label="Product updates" />);

    const label = screen.getByText('Product updates');

    // The rule reads the hidden input Base UI renders right before the label.
    expect(label.previousElementSibling).toBeDisabled();
    expect(label).toHaveClass('[input:disabled+&]:text-muted-foreground');
  });

  it('applies classNames to the field, thumb, and label slots', () => {
    const { container } = render(
      <Switch
        classNames={{ field: 'field-x', label: 'label-x', thumb: 'thumb-x' }}
        label="Notifications"
      />,
    );
    expect(container.querySelector('[data-slot="switch-field"]')).toHaveClass('field-x');
    expect(container.querySelector('[data-slot="switch-thumb"]')).toHaveClass('thumb-x');
    expect(screen.getByText('Notifications')).toHaveClass('label-x');
  });
});
