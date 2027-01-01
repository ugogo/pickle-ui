import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Button } from './button';
import { Input } from './form/input';
import { Group } from './group';

describe('Group', () => {
  it('renders a horizontal group with vertical separators by default', () => {
    render(
      <Group aria-label="Actions">
        <Button>One</Button>
        <Group.Separator />
        <Button>Two</Button>
      </Group>,
    );

    expect(screen.getByRole('group', { name: 'Actions' })).toHaveAttribute(
      'data-orientation',
      'horizontal',
    );

    const separator = screen.getByRole('separator');
    expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    expect(separator).toHaveAttribute('data-slot', 'group-separator');
  });

  it('turns its separators across a vertical group', () => {
    render(
      <Group aria-label="Zoom controls" data-testid="group" orientation="vertical">
        <Button aria-label="Zoom in" size="icon" variant="outline">
          +
        </Button>
        <Group.Separator />
        <Button aria-label="Zoom out" size="icon" variant="outline">
          -
        </Button>
      </Group>,
    );

    expect(screen.getByTestId('group')).toHaveAttribute('data-orientation', 'vertical');
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'horizontal');
  });

  it('draws text that stretches to the group, on any element', () => {
    render(
      <Group aria-label="Website">
        <Group.Text render={<label htmlFor="domain" />}>https://</Group.Text>
        <Group.Separator />
        <Input id="domain" size="lg" />
      </Group>,
    );

    const text = screen.getByText('https://');
    expect(text.tagName).toBe('LABEL');
    expect(text).toHaveAttribute('data-slot', 'group-text');
    expect(text).toHaveClass('min-h-9');
    expect(text).not.toHaveClass('h-9');
  });
});
