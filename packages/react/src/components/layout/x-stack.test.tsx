import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { XStack } from './x-stack';

describe('XStack', () => {
  it('renders a row stack with shared Flex props', () => {
    render(
      <XStack align="center" gap={2} justify="between">
        Content
      </XStack>,
    );

    expect(screen.getByText('Content')).toHaveClass(
      'flex',
      'flex-row',
      'items-center',
      'justify-between',
      'gap-2',
    );
    expect(screen.getByText('Content')).toHaveAttribute('data-slot', 'x-stack');
  });

  describe('separator', () => {
    const separators = (container: HTMLElement) =>
      container.querySelectorAll('[data-slot="separator"]');

    it('renders no separator by default', () => {
      const { container } = render(
        <XStack>
          <span>A</span>
          <span>B</span>
        </XStack>,
      );

      expect(separators(container)).toHaveLength(0);
    });

    it('renders a separator between each two children', () => {
      const { container } = render(
        <XStack separator>
          <span>A</span>
          <span>B</span>
          <span>C</span>
        </XStack>,
      );

      const stack = container.firstElementChild!;
      expect(
        [...stack.children].map((child) => child.getAttribute('data-slot') ?? child.textContent),
      ).toEqual(['A', 'separator', 'B', 'separator', 'C']);
    });

    it('skips falsy children', () => {
      const { container } = render(
        <XStack separator>
          {null}
          <span>A</span>
          {false}
          {undefined}
          <span>B</span>
          {null}
        </XStack>,
      );

      expect(separators(container)).toHaveLength(1);
    });

    it('renders vertical separators', () => {
      const { container } = render(
        <XStack separator>
          <span>A</span>
          <span>B</span>
        </XStack>,
      );

      expect(separators(container)[0]).toHaveAttribute('data-orientation', 'vertical');
    });

    it('renders the node a separator function returns', () => {
      const { container } = render(
        <XStack
          separator={({ index, orientation }) => (
            <hr data-orientation={orientation} data-testid={`rule-${index}`} />
          )}
        >
          <span>A</span>
          <span>B</span>
          <span>C</span>
        </XStack>,
      );

      const stack = container.firstElementChild!;
      expect(
        [...stack.children].map((child) => child.getAttribute('data-testid') ?? child.textContent),
      ).toEqual(['A', 'rule-0', 'B', 'rule-1', 'C']);
      expect(screen.getByTestId('rule-0')).toHaveAttribute('data-orientation', 'vertical');
      expect(separators(container)).toHaveLength(0);
    });
  });
});
