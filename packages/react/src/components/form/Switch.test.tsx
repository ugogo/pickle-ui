import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Switch } from './Switch';

describe('Switch', () => {
  it('renders a switch wired to its label', () => {
    render(<Switch label="Notifications" />);
    expect(screen.getByRole('switch', { name: 'Notifications' })).toBeInTheDocument();
  });

  it('renders a bare switch named by aria-label, as in a table row', () => {
    const { container } = render(<Switch aria-label="Enable Ada" />);

    expect(screen.getByRole('switch', { name: 'Enable Ada' })).toBeInTheDocument();
    expect(container.querySelector('label')).toBeNull();
  });

  it.each(['switch', 'text', 'row'])('toggles once when its %s is clicked', (target) => {
    const onCheckedChange = vi.fn();
    render(<Switch label="Notifications" onCheckedChange={onCheckedChange} />);
    const toggle = screen.getByRole('switch', { name: 'Notifications' });
    const text = screen.getByText('Notifications');

    fireEvent.click({ row: text.closest('label')!, switch: toggle, text }[target]!);

    expect(toggle).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
  });

  it('fades only the label of the disabled one', () => {
    render(
      <>
        <Switch disabled label="Off" />
        <Switch label="On" />
      </>,
    );
    // jsdom loads no stylesheet, so check that the selector of `label-disabled` matches.
    expect(screen.getByText('Off').closest('label:has(> input:disabled)')).not.toBeNull();
    expect(screen.getByText('On').closest('label:has(> input:disabled)')).toBeNull();
  });

  it('renders the parts its styles can reach', () => {
    const { container } = render(<Switch label="Notifications" />);
    expect(
      container.querySelector(
        '[data-slot=switch-label] > [data-slot=switch] > [data-slot=switch-thumb]',
      ),
    ).not.toBeNull();
  });
});
