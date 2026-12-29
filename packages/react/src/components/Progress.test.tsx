import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Progress } from './Progress';

describe('Progress', () => {
  it('renders a progressbar with the provided value', () => {
    render(<Progress aria-label="Upload" value={45} />);

    expect(screen.getByRole('progressbar', { name: 'Upload' })).toHaveAttribute(
      'aria-valuenow',
      '45',
    );
  });

  it('renders labeled progress parts', () => {
    render(
      <Progress value={72}>
        <Progress.Label>Design</Progress.Label>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress>,
    );

    expect(screen.getByRole('progressbar', { name: 'Design' })).toBeInTheDocument();
  });

  it('tells the bar how far it is between min and max', () => {
    const { rerender } = render(<Progress aria-label="Upload" max={30} min={10} value={15} />);
    const progress = screen.getByRole('progressbar');

    expect(progress.style.getPropertyValue('--progress')).toBe('0.25');

    rerender(
      <Progress aria-label="Upload" max={30} min={10} style={{ color: 'red' }} value={40} />,
    );

    expect(progress.style.getPropertyValue('--progress')).toBe('1');
    expect(progress.style.color).toBe('red');
  });

  it('sweeps a short bar while the value is unknown, instead of filling the track', () => {
    const { container } = render(<Progress aria-label="Upload" value={null} />);
    const indicator = container.querySelector('[data-slot="progress-indicator"]');

    expect(indicator).toHaveAttribute('data-indeterminate');
    expect(indicator).toHaveClass(
      'data-indeterminate:w-1/3',
      'data-indeterminate:animate-progress-indeterminate',
    );
    expect(indicator).not.toHaveClass('motion-reduce:data-indeterminate:w-full');
  });
});
