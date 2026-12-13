import { render, screen } from '@testing-library/react';
import { fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('renders unchecked by default', () => {
    render(<Checkbox aria-label="Accept" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept' });
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).not.toBeChecked();
  });

  it('renders the control as a native button', () => {
    render(<Checkbox aria-label="Accept" />);
    expect(screen.getByRole('checkbox', { name: 'Accept' }).tagName).toBe('BUTTON');
  });

  it('toggles on click', () => {
    render(<Checkbox aria-label="Accept" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept' });
    expect(checkbox).not.toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('does not render the check indicator when unchecked', () => {
    render(<Checkbox aria-label="Accept" />);
    expect(
      screen
        .getByRole('checkbox', { name: 'Accept' })
        .querySelector('[data-slot="checkbox-indicator"]'),
    ).not.toBeInTheDocument();
  });

  it.each(['checkbox', 'text', 'row'])('toggles once when its %s is clicked', (target) => {
    const onCheckedChange = vi.fn();
    render(<Checkbox label="Accept terms" onCheckedChange={onCheckedChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    const text = screen.getByText('Accept terms');

    fireEvent.click({ checkbox, row: text.closest('label')!, text }[target]!);

    expect(checkbox).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
  });

  it('renders as indeterminate', () => {
    render(<Checkbox aria-label="Partial" indeterminate />);
    const checkbox = screen.getByRole('checkbox', { name: 'Partial' });
    // Base UI renders the checkbox root as a span with role="checkbox";
    // aria-checked="mixed" signals indeterminate state.
    expect(checkbox).toHaveAttribute('aria-checked', 'mixed');
  });

  it('is disabled and blocks interaction', () => {
    render(<Checkbox aria-label="Accept" disabled />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept' });
    expect(checkbox).toBeDisabled();
    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('merges custom className', () => {
    render(<Checkbox aria-label="Accept" className="my-class" />);
    const root = screen.getByRole('checkbox', { name: 'Accept' }).closest('[data-slot="checkbox"]');
    expect(root).toHaveClass('my-class');
  });

  it('fades only the label of the disabled one', () => {
    render(
      <>
        <Checkbox disabled label="Off" />
        <Checkbox label="On" />
      </>,
    );
    // jsdom loads no stylesheet, so check that the selector of `label-disabled` matches.
    expect(screen.getByText('Off').closest('label:has(> input:disabled)')).not.toBeNull();
    expect(screen.getByText('On').closest('label:has(> input:disabled)')).toBeNull();
  });

  it('applies classNames to the indicator and label slots', () => {
    const { container } = render(
      <Checkbox
        classNames={{
          indicator: 'indicator-x',
          label: 'label-x',
        }}
        defaultChecked
        label="Accept"
      />,
    );
    expect(container.querySelector('[data-slot="checkbox-indicator"]')).toHaveClass('indicator-x');
    expect(screen.getByText('Accept').closest('[data-slot="checkbox-label"]')).toHaveClass(
      'label-x',
    );
  });
});
