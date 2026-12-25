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

  it('sweeps a short bar while the value is unknown, instead of filling the track', () => {
    const { container } = render(<Progress aria-label="Upload" value={null} />);
    const indicator = container.querySelector('[data-slot="progress-indicator"]');

    expect(indicator).toHaveAttribute('data-indeterminate');
    expect(indicator).toHaveClass(
      'data-indeterminate:w-1/3',
      'data-indeterminate:animate-progress-indeterminate',
    );
  });
});
