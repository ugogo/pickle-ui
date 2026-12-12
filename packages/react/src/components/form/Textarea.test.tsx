import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Textarea } from './Textarea';

describe('Textarea', () => {
  it('renders one element, styled by className and the deprecated classNames.textarea', () => {
    const { container } = render(
      <Textarea
        aria-label="Message"
        className="control-x"
        classNames={{ textarea: 'textarea-x' }}
      />,
    );
    const textarea = screen.getByRole('textbox', { name: 'Message' });

    expect(container.firstElementChild).toBe(textarea);
    expect(textarea).toHaveAttribute('data-slot', 'textarea');
    expect(textarea).toHaveAttribute('data-size', 'md');
    expect(textarea).toHaveClass('control-x', 'textarea-x');
  });

  it('forwards native textarea props', () => {
    render(<Textarea aria-label="Bio" defaultValue="Hello" rows={6} />);

    const textarea = screen.getByRole('textbox', { name: 'Bio' });
    expect(textarea).toHaveValue('Hello');
    expect(textarea).toHaveAttribute('rows', '6');
  });
});
