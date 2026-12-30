import { IconStar } from '@tabler/icons-react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Toggle } from './Toggle';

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
      <Toggle className="rounded-full" size="icon-sm" variant="outline">
        <Toggle.Icon icon={IconStar} />
      </Toggle>,
    );

    const toggle = screen.getByRole('button');

    expect(toggle).toHaveAttribute('data-slot', 'toggle');
    expect(toggle).toHaveAttribute('data-size', 'icon-sm');
    expect(toggle).toHaveAttribute('data-variant', 'outline');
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
    expect(toggle).toHaveAttribute('data-variant', 'ghost');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('data-on', 'false');
  });
});
