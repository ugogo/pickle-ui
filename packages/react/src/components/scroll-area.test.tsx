import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ScrollArea } from './scroll-area';

describe('ScrollArea', () => {
  it('composes its viewport and content automatically', () => {
    const { container } = render(<ScrollArea>Scrollable content</ScrollArea>);

    expect(container.querySelector('[data-slot="scroll-area-viewport"]')).toContainElement(
      screen.getByText('Scrollable content'),
    );
  });

  it('styles its viewport and content through classNames', () => {
    const { container } = render(
      <ScrollArea classNames={{ content: 'p-4', viewport: 'max-h-40' }}>Versions</ScrollArea>,
    );

    expect(container.querySelector('[data-slot="scroll-area-content"]')).toHaveClass('p-4');
    expect(container.querySelector('[data-slot="scroll-area-viewport"]')).toHaveClass('max-h-40');
  });

  it('keeps low-level parts available for custom composition', () => {
    const { container } = render(
      <ScrollArea.Root>
        <ScrollArea.Viewport data-testid="custom-viewport">
          <ScrollArea.Content>Custom content</ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>,
    );

    expect(screen.getByTestId('custom-viewport')).toHaveTextContent('Custom content');
    expect(container.querySelectorAll('[data-slot="scroll-area-viewport"]')).toHaveLength(1);
  });

  it('keeps the content as wide as the viewport, so long text wraps', () => {
    const { container } = render(<ScrollArea>Long text</ScrollArea>);

    expect(container.querySelector('[data-slot="scroll-area-content"]')).toHaveStyle({
      minWidth: '0',
    });
  });

  it('lets the content of a horizontal area grow past the viewport', () => {
    const { container } = render(<ScrollArea orientation="horizontal">Wide row</ScrollArea>);

    expect(container.querySelector('[data-slot="scroll-area-content"]')).toHaveStyle({
      minWidth: 'fit-content',
    });
  });
});
