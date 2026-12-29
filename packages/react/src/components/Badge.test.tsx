import { IconPlus } from '@tabler/icons-react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Badge } from './Badge';

const badgeOf = (text: string) => screen.getByText(text).closest('[data-slot=badge]');

describe('Badge', () => {
  it('supports the success variant', () => {
    render(<Badge variant="success">Complete</Badge>);
    expect(badgeOf('Complete')).toHaveClass('bg-success-subtle');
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

    expect(badgeOf('New')).toHaveAttribute('data-variant', 'default');
    expect(badgeOf('New')).toHaveAttribute('data-size', 'md');
    expect(badgeOf('Pending')).toHaveAttribute('data-variant', 'warning');
    expect(badgeOf('Pending')).toHaveAttribute('data-size', 'sm');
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

  it('draws a larger icon at `lg`', () => {
    const { container } = render(
      <Badge size="lg">
        <Badge.Icon icon={IconPlus} />
        New
      </Badge>,
    );

    expect(container.querySelector('[data-slot=badge-icon]')).toHaveClass('size-3.5');
  });

  it('cuts a long text, kept in one piece, inside its own element', () => {
    render(<Badge>{3} new messages</Badge>);

    const text = screen.getByText('3 new messages');
    expect(text).toHaveClass('truncate');
    expect(text.parentElement).toHaveAttribute('data-slot', 'badge');
    expect(text.parentElement).toHaveClass('max-w-full');
  });

  it('cuts a text that comes in a fragment', () => {
    render(
      <Badge>
        <>Waiting for review</>
      </Badge>,
    );

    expect(screen.getByText('Waiting for review')).toHaveClass('truncate');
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
