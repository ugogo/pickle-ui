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

  it('uses the default avatar dimensions', () => {
    render(
      <Avatar data-testid="avatar">
        <Avatar.Fallback>MC</Avatar.Fallback>
      </Avatar>,
    );

    expect(screen.getByTestId('avatar')).toHaveClass('size-8');
  });

  it('stacks a group with CSS, inside its own stacking context', () => {
    render(
      <Avatar.Group data-testid="group">
        <Avatar>
          <Avatar.Fallback>MC</Avatar.Fallback>
        </Avatar>
        <Avatar>
          <Avatar.Fallback>AR</Avatar.Fallback>
        </Avatar>
      </Avatar.Group>,
    );

    const group = screen.getByTestId('group');
    expect(group).toHaveClass('isolate');

    for (const avatar of group.children) {
      expect(avatar).not.toHaveAttribute('style');
    }
  });
});
