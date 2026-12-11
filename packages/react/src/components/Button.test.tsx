import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Button } from './Button';

describe('Button', () => {
  it('renders its children and defaults to type="button"', () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole('button', { name: 'Click me' });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('type', 'button');
  });

  it.each([
    ['xs', 'h-6'],
    ['sm', 'h-7'],
    ['md', 'h-8'],
    ['lg', 'h-9'],
    ['xl', 'h-10'],
  ] as const)('keeps size %s at %s on every screen width', (size, height) => {
    render(<Button size={size}>Save</Button>);
    const classes = [...screen.getByRole('button').classList];

    expect(classes).toContain(height);
    expect(classes.filter((name) => /^sm:(h|size|min-[hw])-/.test(name))).toEqual([]);
  });

  it('marks the side that holds an icon next to a label', () => {
    render(
      <>
        <Button>
          <svg data-testid="start" />
          Add
        </Button>
        <Button>
          Next
          <svg />
        </Button>
        <Button aria-label="Close" size="icon">
          <svg />
        </Button>
        <Button>Plain</Button>
      </>,
    );

    const [start, end, iconOnly, plain] = screen.getAllByRole('button');
    expect(start).toHaveAttribute('data-icon-start', '');
    expect(start).not.toHaveAttribute('data-icon-end');
    expect(end).toHaveAttribute('data-icon-end', '');
    expect(end).not.toHaveAttribute('data-icon-start');
    expect(iconOnly).not.toHaveAttribute('data-icon-start');
    expect(plain).not.toHaveAttribute('data-icon-start');
    expect(plain).not.toHaveAttribute('data-icon-end');
  });

  it('trims the icon side unless the consumer sets its own padding', () => {
    render(
      <>
        <Button>
          <svg />
          <span>Add</span>
        </Button>
        <Button className="px-6">
          <svg />
          Add
        </Button>
      </>,
    );

    const [wrapped, custom] = screen.getAllByRole('button');
    expect(wrapped).toHaveAttribute('data-icon-start', '');
    expect(wrapped).toHaveClass('ps-2.5');
    expect(custom).toHaveClass('px-6');
    expect(custom).not.toHaveClass('ps-2.5');
  });

  it('exposes its variant and size as data attributes, defaults included', () => {
    render(
      <>
        <Button>Default</Button>
        <Button size="lg" variant="outline">
          Outline
        </Button>
      </>,
    );

    const defaultButton = screen.getByRole('button', { name: 'Default' });
    expect(defaultButton).toHaveAttribute('data-variant', 'default');
    expect(defaultButton).toHaveAttribute('data-size', 'md');

    const outlineButton = screen.getByRole('button', { name: 'Outline' });
    expect(outlineButton).toHaveAttribute('data-variant', 'outline');
    expect(outlineButton).toHaveAttribute('data-size', 'lg');
  });

  it('omits the data attributes when variant and size are null', () => {
    render(
      <Button size={null} variant={null}>
        Unstyled
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Unstyled' });
    expect(button).not.toHaveAttribute('data-variant');
    expect(button).not.toHaveAttribute('data-size');
    expect(button).not.toHaveClass('h-8');
  });

  it('shows a silent loading indicator when loading', () => {
    const { container } = render(<Button loading>Save</Button>);

    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
    expect(container.querySelector('[data-slot="button-loading-indicator"]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Loading')).not.toBeInTheDocument();
  });

  it('renders button styles on the element passed to render', () => {
    render(
      <Button render={<a href="/docs" />} variant="outline">
        Documentation
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'Documentation' });
    expect(link).toHaveAttribute('data-slot', 'button');
    expect(link).not.toHaveAttribute('type');
    expect(link.className).toContain('border');
  });

  it('marks a rendered element as disabled without the disabled attribute', () => {
    render(
      <Button disabled render={<a href="/docs" />}>
        Documentation
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'Documentation' });
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).not.toHaveAttribute('disabled');
  });

  it('applies classNames to the loading indicator slot', () => {
    const { container } = render(
      <Button classNames={{ loadingIndicator: 'spinner-x' }} loading>
        Save
      </Button>,
    );
    expect(container.querySelector('[data-slot="button-loading-indicator"]')).toHaveClass(
      'spinner-x',
    );
  });
});
