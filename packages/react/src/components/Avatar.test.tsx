import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders fallback content', () => {
    render(
      <Avatar>
        <Avatar.Fallback>MC</Avatar.Fallback>
      </Avatar>,
    );

    expect(screen.getByText('MC')).toBeInTheDocument();
  });

  it('exposes its size as a data attribute, the default included', () => {
    render(
      <>
        <Avatar data-testid="default" />
        <Avatar data-testid="large" size="lg" />
        <Avatar className="size-16" data-testid="custom" />
      </>,
    );

    expect(screen.getByTestId('default')).toHaveClass('size-8');
    expect(screen.getByTestId('default')).toHaveAttribute('data-size', 'md');
    expect(screen.getByTestId('large')).toHaveClass('size-10');
    expect(screen.getByTestId('large')).toHaveAttribute('data-size', 'lg');
    expect(screen.getByTestId('custom')).toHaveClass('size-16');
    expect(screen.getByTestId('custom')).not.toHaveClass('size-8');
  });

  it('stacks a group inside its own stacking context', () => {
    render(<Avatar.Group data-testid="group" />);

    expect(screen.getByTestId('group')).toHaveClass('isolate');
  });
});
