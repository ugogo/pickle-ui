import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Button } from '../Button';
import { Input } from './Input';

const heightClasses = (element: Element) =>
  [...element.classList].filter((name) => name.startsWith('h-')).sort();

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

  it('renders one element, styled by className', () => {
    const { container } = render(<Input aria-label="Email" className="class-x" />);
    expect(container.firstElementChild).toBe(screen.getByRole('textbox', { name: 'Email' }));
    expect(container.firstElementChild).toHaveClass('class-x');
  });

  it('gives a className function the state of the field', () => {
    render(
      <Input
        aria-label="Email"
        className={({ disabled }) => (disabled ? 'is-off' : '')}
        disabled
      />,
    );

    expect(screen.getByRole('textbox')).toHaveClass('is-off', 'h-8');
  });

  it('exposes the resolved size on the input', () => {
    render(
      <>
        <Input aria-label="Default" />
        <Input aria-label="Small" size="sm" />
        <Input aria-label="Numeric" size={20} />
      </>,
    );

    expect(screen.getAllByRole('textbox').map((input) => input.dataset.size)).toEqual([
      'md',
      'sm',
      'md',
    ]);
  });
});
