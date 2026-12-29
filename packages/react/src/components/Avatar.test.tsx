import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Avatar } from './Avatar';

afterEach(() => vi.unstubAllGlobals());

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

  it('shows the image once it loads, and the fallback when it fails', async () => {
    const loads: ((loaded: boolean) => void)[] = [];

    vi.stubGlobal(
      'Image',
      class {
        onerror?: () => void;
        onload?: () => void;

        constructor() {
          loads.push((loaded) => (loaded ? this.onload?.() : this.onerror?.()));
        }
      },
    );

    render(
      <>
        <Avatar>
          <Avatar.Image alt="Maya Chen" src="/maya.png" />
          <Avatar.Fallback>MC</Avatar.Fallback>
        </Avatar>
        <Avatar>
          <Avatar.Image alt="Ada Byron" src="/missing.png" />
          <Avatar.Fallback>AB</Avatar.Fallback>
        </Avatar>
      </>,
    );

    act(() => {
      loads[0](true);
      loads[1](false);
    });

    expect(await screen.findByRole('img', { name: 'Maya Chen' })).toBeInTheDocument();
    expect(screen.queryByText('MC')).not.toBeInTheDocument();
    expect(screen.queryByRole('img', { name: 'Ada Byron' })).not.toBeInTheDocument();
    expect(screen.getByText('AB')).toBeInTheDocument();
  });
});
