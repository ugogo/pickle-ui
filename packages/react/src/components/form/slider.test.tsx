import { Field } from '@base-ui/react/field';
import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Slider } from './slider';

/** The thumbs' names. Base UI hides the thumbs until it measures them, which jsdom can't. */
function thumbNames(container: HTMLElement) {
  return [...container.querySelectorAll('input[type=range]')].map(
    (thumb) =>
      thumb.getAttribute('aria-label') ??
      thumb
        .getAttribute('aria-labelledby')
        ?.split(' ')
        .map((id) => document.getElementById(id)?.textContent)
        .join(' '),
  );
}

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

  it.each([
    ['its Slider.Label', <Slider.Label key="label">Price</Slider.Label>, {}],
    ['aria-labelledby', null, { 'aria-labelledby': 'heading' }],
  ])('names the ends of a range after %s', (_, children, props) => {
    const { container } = render(
      <>
        <h2 id="heading">Price</h2>
        <Slider defaultValue={[20, 50, 80]} {...props}>
          {children}
        </Slider>
      </>,
    );

    expect(thumbNames(container)).toEqual(['Price minimum', 'Price 2', 'Price maximum']);
  });

  it('names the ends of a range after the label of its field', () => {
    const { container } = render(
      <Field.Root>
        <Field.Label>Price</Field.Label>
        <Slider defaultValue={[20, 80]} />
      </Field.Root>,
    );

    expect(thumbNames(container)).toEqual(['Price minimum', 'Price maximum']);
  });

  it('lets getAriaLabel name each end', () => {
    const { container } = render(
      <Slider
        aria-labelledby="heading"
        defaultValue={[20, 80]}
        getAriaLabel={(index) => ['Prix minimum', 'Prix maximum'][index]}
      />,
    );

    expect(thumbNames(container)).toEqual(['Prix minimum', 'Prix maximum']);
    expect(container.querySelector('input[aria-labelledby]')).toBeNull();
  });

  it('keeps the element and the ref of a labelled range', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Slider defaultValue={[20, 80]} ref={ref} render={<section />} />);

    expect(ref.current?.tagName).toBe('SECTION');
    expect(ref.current).toHaveAttribute('data-slot', 'slider');
  });

  it("hands the slider's state to a render function", () => {
    const { container } = render(
      <Slider
        defaultValue={[20, 80]}
        render={(props, state) => <div {...props} data-sum={state.values[0] + state.values[1]} />}
      >
        <Slider.Label>Price</Slider.Label>
      </Slider>,
    );

    expect(container.querySelector('[data-slot=slider]')).toHaveAttribute('data-sum', '100');
    expect(thumbNames(container)).toEqual(['Price minimum', 'Price maximum']);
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
    expect(functionProps(Slider({ defaultValue: [20, 80] }))).toEqual([]);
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

  it('disables every thumb', () => {
    render(<Slider aria-label="Price" defaultValue={[20, 80]} disabled />);

    for (const thumb of screen.getAllByRole('slider', { hidden: true }))
      expect(thumb).toBeDisabled();
  });

  it('follows a controlled range and reports both ends', () => {
    const onValueChange = vi.fn();
    render(<Slider aria-label="Price" onValueChange={onValueChange} value={[20, 80]} />);
    const [start, end] = screen.getAllByRole('slider', { hidden: true });

    fireEvent.keyDown(end, { key: 'ArrowRight' });

    expect(onValueChange).toHaveBeenCalledWith([20, 81], expect.anything());
    expect(start).toHaveValue('20');
    expect(end).toHaveValue('80');
  });
});
