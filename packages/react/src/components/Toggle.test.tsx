import { IconStar } from '@tabler/icons-react';
import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Toggle, type ToggleGroupProps } from './Toggle';

function pressedToggles() {
  return screen.queryAllByRole('button', { pressed: true }).map((toggle) => toggle.textContent);
}

function renderGroup(props?: ToggleGroupProps) {
  return render(
    <Toggle.Group aria-label="Tool" defaultValue={['select']} {...props}>
      <Toggle value="select">Select</Toggle>
      <Toggle value="arrow">Arrow</Toggle>
      <Toggle value="draw">Draw</Toggle>
    </Toggle.Group>,
  );
}

describe('Toggle', () => {
  it('turns on and off, and tells both', () => {
    const onPressedChange = vi.fn();
    render(
      <Toggle aria-label="Mute" onPressedChange={onPressedChange}>
        <Toggle.Icon icon={IconStar} />
      </Toggle>,
    );

    const toggle = screen.getByRole('button', { name: 'Mute' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(toggle).toHaveAttribute('data-pressed');
    expect(onPressedChange).toHaveBeenLastCalledWith(true, expect.anything());

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(toggle).not.toHaveAttribute('data-pressed');
  });

  it("takes the look of a button, under slots of its own, and the app's classes last", () => {
    const { container } = render(
      <Toggle className="rounded-full" size="icon-sm" variant="ghost">
        <Toggle.Icon icon={IconStar} />
      </Toggle>,
    );

    const toggle = screen.getByRole('button');

    expect(toggle).toHaveAttribute('data-slot', 'toggle');
    expect(toggle).toHaveAttribute('data-size', 'icon-sm');
    expect(toggle).toHaveAttribute('data-variant', 'ghost');
    expect(toggle).toHaveAttribute('type', 'button');
    expect(toggle).toHaveClass('size-8', 'rounded-full');
    expect(toggle).not.toHaveClass('rounded-lg');
    expect(container.querySelector('svg')).toHaveAttribute('data-slot', 'toggle-icon');
  });

  it('ignores clicks while disabled', () => {
    const onPressedChange = vi.fn();
    render(
      <Toggle disabled onPressedChange={onPressedChange}>
        Mute
      </Toggle>,
    );

    const toggle = screen.getByRole('button', { name: 'Mute' });
    fireEvent.click(toggle);

    expect(toggle).toBeDisabled();
    expect(onPressedChange).not.toHaveBeenCalled();
  });

  it('gives its state to a render function, and keeps its look on what it renders', () => {
    render(
      <Toggle
        defaultPressed
        render={(props, { pressed }) => <button {...props} data-on={String(pressed)} />}
      >
        Mute
      </Toggle>,
    );

    const toggle = screen.getByRole('button', { name: 'Mute' });
    expect(toggle).toHaveAttribute('data-on', 'true');
    expect(toggle).toHaveAttribute('data-variant', 'outline');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('data-on', 'false');
  });
});

describe('Toggle.Group', () => {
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
    const onPressedChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <Toggle.Group defaultValue={['select']} onValueChange={onValueChange} required>
        <Toggle onPressedChange={onPressedChange} value="select">
          Select
        </Toggle>
        <Toggle value="arrow">Arrow</Toggle>
      </Toggle.Group>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Select' }));
    expect(pressedToggles()).toEqual(['Select']);
    expect(onPressedChange).not.toHaveBeenCalled();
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
        <Toggle.Group onValueChange={([nextTool]) => setTool(nextTool)} required value={[tool]}>
          <Toggle value="select">Select</Toggle>
          <Toggle value="arrow">Arrow</Toggle>
        </Toggle.Group>
      );
    }

    render(<Tools />);

    fireEvent.click(screen.getByRole('button', { name: 'Arrow' }));
    fireEvent.click(screen.getByRole('button', { name: 'Arrow' }));

    expect(pressedToggles()).toEqual(['Arrow']);
  });

  it('keeps its value when `onValueChange` cancels the change', () => {
    renderGroup({ onValueChange: (_, eventDetails) => eventDetails.cancel() });

    fireEvent.click(screen.getByRole('button', { name: 'Arrow' }));

    expect(pressedToggles()).toEqual(['Select']);
  });

  it('refuses a toggle without a value, which Base UI would name itself', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() =>
      render(
        <Toggle.Group>
          <Toggle value="">All</Toggle>
        </Toggle.Group>,
      ),
    ).toThrow('must have a value');
  });

  it('gives its size and variant to its toggles, which can set their own', () => {
    render(
      <Toggle.Group aria-label="Tool" size="sm" variant="ghost">
        <Toggle value="select">Select</Toggle>
        <Toggle size="lg" value="arrow" variant="secondary">
          Arrow
        </Toggle>
      </Toggle.Group>,
    );

    const select = screen.getByRole('button', { name: 'Select' });
    const arrow = screen.getByRole('button', { name: 'Arrow' });

    expect(screen.getByRole('group')).toHaveAttribute('data-size', 'sm');
    expect(screen.getByRole('group')).toHaveAttribute('data-variant', 'ghost');
    expect(select).toHaveAttribute('data-size', 'sm');
    expect(select).toHaveAttribute('data-variant', 'ghost');
    expect(arrow).toHaveAttribute('data-size', 'lg');
    expect(arrow).toHaveAttribute('data-variant', 'secondary');
  });

  it('disables every toggle', () => {
    renderGroup({ disabled: true });

    for (const toggle of screen.getAllByRole('button')) {
      expect(toggle).toBeDisabled();
    }
  });

  it('joins its toggles into one control with `outline`, and sets the others apart', () => {
    const { rerender } = render(<Toggle.Group aria-label="Tool" />);
    const group = screen.getByRole('group');

    expect(group).toHaveClass('joins-previous:border-s-0');
    expect(group).not.toHaveClass('gap-1');

    rerender(<Toggle.Group aria-label="Tool" orientation="vertical" />);
    expect(group).toHaveClass('flex-col', 'joins-previous:border-t-0');
    expect(group).not.toHaveClass('joins-previous:border-s-0');

    rerender(<Toggle.Group aria-label="Tool" variant="ghost" />);
    expect(group).toHaveClass('gap-1');
    expect(group).not.toHaveClass('joins-previous:border-s-0');
  });
});
