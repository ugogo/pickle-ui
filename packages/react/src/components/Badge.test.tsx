import { IconPlus } from '@tabler/icons-react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Badge } from './Badge';

describe('Badge', () => {
  it('supports the success variant', () => {
    render(<Badge variant="success">Complete</Badge>);
    expect(screen.getByText('Complete')).toHaveClass('bg-success-subtle');
  });

  it('exposes its variant and size as data attributes, defaults included', () => {
    render(
      <>
        <Badge>New</Badge>
        <Badge size="sm" variant="warning">
          Pending
        </Badge>
      </>,
    );

    expect(screen.getByText('New')).toHaveAttribute('data-variant', 'default');
    expect(screen.getByText('New')).toHaveAttribute('data-size', 'md');
    expect(screen.getByText('Pending')).toHaveAttribute('data-variant', 'warning');
    expect(screen.getByText('Pending')).toHaveAttribute('data-size', 'sm');
  });

  it('draws its icon hidden from screen readers, in its size or its own', () => {
    const { container } = render(
      <Badge>
        <Badge.Icon icon={IconPlus} />
        <Badge.Icon className="text-info size-4" icon={IconPlus} />
        New
      </Badge>,
    );

    const [icon, custom] = container.querySelectorAll('[data-slot=badge-icon]');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(icon).toHaveClass('size-3', 'opacity-80');
    expect(custom).toHaveClass('size-4', 'text-info', 'opacity-80');
    expect(custom).not.toHaveClass('size-3');
  });

  it('renders on the element passed to render', () => {
    render(
      <Badge render={<a href="/inbox" />} variant="outline">
        Inbox
      </Badge>,
    );

    const link = screen.getByRole('link', { name: 'Inbox' });
    expect(link).toHaveAttribute('data-slot', 'badge');
    expect(link).toHaveAttribute('data-variant', 'outline');
  });
});
