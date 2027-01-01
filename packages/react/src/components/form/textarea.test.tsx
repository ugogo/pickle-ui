import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Textarea } from './textarea';

describe('Textarea', () => {
  it('renders one element, styled by className', () => {
    const { container } = render(<Textarea aria-label="Message" className="class-x" />);

    expect(container.firstElementChild).toBe(screen.getByRole('textbox', { name: 'Message' }));
    expect(container.firstElementChild).toHaveClass('class-x');
  });
});
