import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';

import { Slider } from './Slider';

describe('Slider', () => {
  it('applies classNames to the control, track, indicator, and thumb slots', () => {
    const { container } = render(
      <Slider
        aria-label="Volume"
        classNames={{
          control: 'control-x',
          indicator: 'indicator-x',
          thumb: 'thumb-x',
          track: 'track-x',
        }}
        defaultValue={40}
      />,
    );
    expect(container.querySelector('[data-slot="slider-control"]')).toHaveClass('control-x');
    expect(container.querySelector('[data-slot="slider-track"]')).toHaveClass('track-x');
    expect(container.querySelector('[data-slot="slider-indicator"]')).toHaveClass('indicator-x');
    expect(container.querySelector('[data-slot="slider-thumb"]')).toHaveClass('thumb-x');
  });

  it('names the ends of a range after its aria-label', () => {
    render(<Slider aria-label="Price" defaultValue={[20, 80]} />);

    expect(screen.getByLabelText('Price minimum')).toBeInTheDocument();
    expect(screen.getByLabelText('Price maximum')).toBeInTheDocument();
  });

  it('renders from a Server Component, which can pass no function to Base UI', () => {
    const functionProps = (node: React.ReactNode): string[] =>
      React.Children.toArray(node).flatMap((child) => {
        if (!React.isValidElement<{ children?: React.ReactNode }>(child)) return [];

        return [
          ...Object.entries(child.props)
            .filter(([, value]) => typeof value === 'function')
            .map(([name]) => name),
          ...functionProps(child.props.children),
        ];
      });

    // Called, not rendered: a Server Component hands Base UI the tree it returns.
    expect(functionProps(Slider({ 'aria-label': 'Volume', defaultValue: 40 }))).toEqual([]);
  });
});

describe('Slider.Marks', () => {
  const labels = (container: HTMLElement) =>
    [...container.querySelectorAll('[data-slot=slider-marks] > span')].map(
      (mark) => mark.textContent,
    );

  it('draws every tick of a fractional step, without float noise', () => {
    const { container, rerender } = render(<Slider.Marks max={0.3} step={0.1} />);

    expect(labels(container)).toEqual(['0', '0.1', '0.2', '0.3']);

    rerender(<Slider.Marks max={0.3} min={-0.3} step={0.1} />);
    expect(labels(container)).toEqual(['-0.3', '-0.2', '-0.1', '0', '0.1', '0.2', '0.3']);
  });

  it('takes the props of its element', () => {
    render(<Slider.Marks data-testid="marks" id="scale" max={2} />);

    expect(screen.getByTestId('marks')).toHaveAttribute('id', 'scale');
  });
});
