import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Toggle } from './Toggle';
import { ToggleGroup, type ToggleGroupProps } from './ToggleGroup';

function pressedToggles() {
  return screen.queryAllByRole('button', { pressed: true }).map((toggle) => toggle.textContent);
}

function renderGroup(props?: ToggleGroupProps) {
  return render(
    <ToggleGroup aria-label="Tool" defaultValue={['select']} {...props}>
      <Toggle value="select">Select</Toggle>
      <Toggle value="arrow">Arrow</Toggle>
      <Toggle value="draw">Draw</Toggle>
    </ToggleGroup>,
  );
}

describe('ToggleGroup', () => {
  it('keeps one toggle on at most, and lets a press turn it off', () => {
    const onValueChange = vi.fn();
    renderGroup({ onValueChange });

    expect(screen.getByRole('group', { name: 'Tool' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Arrow' }));
    expect(pressedToggles()).toEqual(['Arrow']);

    fireEvent.click(screen.getByRole('button', { name: 'Arrow' }));
    expect(pressedToggles()).toEqual([]);
    expect(onValueChange).toHaveBeenLastCalledWith([], expect.anything());
  });

  it('keeps the last toggle on while `required`, without a call', () => {
    const onValueChange = vi.fn();
    renderGroup({ onValueChange, required: true });

    fireEvent.click(screen.getByRole('button', { name: 'Select' }));
    expect(pressedToggles()).toEqual(['Select']);
    expect(onValueChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Arrow' }));
    expect(pressedToggles()).toEqual(['Arrow']);
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(['arrow'], expect.anything());
  });

  it('turns off every toggle but the last with `multiple` and `required`', () => {
    renderGroup({ defaultValue: ['select', 'draw'], multiple: true, required: true });

    fireEvent.click(screen.getByRole('button', { name: 'Select' }));
    fireEvent.click(screen.getByRole('button', { name: 'Draw' }));

    expect(pressedToggles()).toEqual(['Draw']);
  });

  it('holds a controlled value that a press on the active toggle never empties', () => {
    function Tools() {
      const [tool, setTool] = React.useState('select');

      return (
        <ToggleGroup onValueChange={([nextTool]) => setTool(nextTool)} required value={[tool]}>
          <Toggle value="select">Select</Toggle>
          <Toggle value="arrow">Arrow</Toggle>
        </ToggleGroup>
      );
    }

    render(<Tools />);

    fireEvent.click(screen.getByRole('button', { name: 'Arrow' }));
    fireEvent.click(screen.getByRole('button', { name: 'Arrow' }));

    expect(pressedToggles()).toEqual(['Arrow']);
  });

  it('gives its size and variant to its toggles, which can set their own', () => {
    render(
      <ToggleGroup aria-label="Tool" size="sm" variant="outline">
        <Toggle value="select">Select</Toggle>
        <Toggle size="lg" value="arrow" variant="secondary">
          Arrow
        </Toggle>
      </ToggleGroup>,
    );

    const select = screen.getByRole('button', { name: 'Select' });
    const arrow = screen.getByRole('button', { name: 'Arrow' });

    expect(screen.getByRole('group')).toHaveAttribute('data-size', 'sm');
    expect(screen.getByRole('group')).toHaveAttribute('data-variant', 'outline');
    expect(select).toHaveAttribute('data-size', 'sm');
    expect(select).toHaveAttribute('data-variant', 'outline');
    expect(arrow).toHaveAttribute('data-size', 'lg');
    expect(arrow).toHaveAttribute('data-variant', 'secondary');
  });

  it('disables every toggle', () => {
    renderGroup({ disabled: true });

    for (const toggle of screen.getAllByRole('button')) {
      expect(toggle).toBeDisabled();
    }
  });
});
