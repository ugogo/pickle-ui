import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Button } from '../Button';
import { Input } from './Input';

const heightClasses = (element: Element) =>
  [...element.classList].filter((name) => /^(sm:)?h-/.test(name)).sort();

describe('Input', () => {
  it.each(['sm', 'md', 'lg'] as const)('matches the Button height at size %s', (size) => {
    render(
      <>
        <Input aria-label="Email" size={size} />
        <Button size={size}>Submit</Button>
      </>,
    );
    const control = screen.getByRole('textbox', { name: 'Email' });
    const unstyled = render(<Input aria-label="Name" size={size} unstyled />).getByRole('textbox', {
      name: 'Name',
    });
    const button = screen.getByRole('button', { name: 'Submit' });

    expect(heightClasses(control)).toEqual(heightClasses(button));
    expect(heightClasses(unstyled)).toEqual(heightClasses(button));
  });

  it('renders one element, styled by className and the deprecated classNames.input', () => {
    const { container } = render(
      <Input aria-label="Email" className="control-x" classNames={{ input: 'input-x' }} />,
    );
    const input = screen.getByRole('textbox', { name: 'Email' });

    expect(container.firstElementChild).toBe(input);
    expect(input).toHaveAttribute('data-slot', 'input');
    expect(input).toHaveClass('control-x', 'input-x');
  });

  it('exposes the resolved size on the input', () => {
    render(
      <>
        <Input aria-label="Default" />
        <Input aria-label="Small" size="sm" />
        <Input aria-label="Numeric" size={20} />
      </>,
    );

    expect(screen.getAllByRole('textbox').map((input) => input.getAttribute('data-size'))).toEqual([
      'md',
      'sm',
      'md',
    ]);
    expect(screen.getByRole('textbox', { name: 'Numeric' })).toHaveAttribute('size', '20');
  });
});
