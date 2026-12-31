import { fireEvent, render, screen } from '@testing-library/react-native';
import { useEffect, useState } from 'react';

import { Toggle, type ToggleGroupProps } from './Toggle';

const Glyph = () => null;

function getToggle(name: string) {
  return screen.getByRole('togglebutton', { name });
}

/** What a screen reader announces. Testing Library's `toBeChecked` doesn't know this role. */
function isOn(name: string) {
  return getToggle(name).props.accessibilityState.checked;
}

function pressedToggles() {
  return ['Select', 'Arrow', 'Draw'].filter(isOn);
}

function ToolGroup(props: ToggleGroupProps) {
  return (
    <Toggle.Group accessibilityLabel="Tool" defaultValue={['Select']} {...props}>
      {['Select', 'Arrow', 'Draw'].map((tool) => (
        <Toggle accessibilityLabel={tool} key={tool} value={tool}>
          <Toggle.Icon icon={Glyph} />
        </Toggle>
      ))}
    </Toggle.Group>
  );
}

describe('Toggle', () => {
  it('turns on and off, and tells both', async () => {
    const onPressedChange = jest.fn();
    await render(<Toggle onPressedChange={onPressedChange}>Mute</Toggle>);

    expect(isOn('Mute')).toBe(false);

    await fireEvent.press(getToggle('Mute'));
    expect(isOn('Mute')).toBe(true);
    expect(onPressedChange).toHaveBeenLastCalledWith(true);

    await fireEvent.press(getToggle('Mute'));
    expect(isOn('Mute')).toBe(false);
    expect(onPressedChange).toHaveBeenLastCalledWith(false);
  });

  it('follows `pressed` while controlled', async () => {
    const onPressedChange = jest.fn();
    await render(
      <Toggle onPressedChange={onPressedChange} pressed>
        Mute
      </Toggle>,
    );

    await fireEvent.press(getToggle('Mute'));

    expect(onPressedChange).toHaveBeenCalledWith(false);
    expect(isOn('Mute')).toBe(true);
  });

  it("fills the button while on, in place of the button's own fill", async () => {
    const { rerender } = await render(<Toggle variant="ghost">Mute</Toggle>);
    expect(getToggle('Mute').props.className).toContain('active:bg-accent');

    await rerender(
      <Toggle pressed variant="ghost">
        Mute
      </Toggle>,
    );
    expect(getToggle('Mute').props.className).toContain('dark:bg-foreground/15');
    expect(getToggle('Mute').props.className).not.toContain('active:bg-accent');
  });

  it('ignores presses while disabled', async () => {
    const onPressedChange = jest.fn();
    await render(
      <Toggle disabled onPressedChange={onPressedChange}>
        Mute
      </Toggle>,
    );

    await fireEvent.press(getToggle('Mute'));

    expect(getToggle('Mute')).toBeDisabled();
    expect(onPressedChange).not.toHaveBeenCalled();
  });
});

describe('Toggle.Group', () => {
  it('keeps one toggle on at most, and lets a press turn it off', async () => {
    const onValueChange = jest.fn();
    await render(<ToolGroup onValueChange={onValueChange} />);

    await fireEvent.press(getToggle('Arrow'));
    expect(pressedToggles()).toEqual(['Arrow']);

    await fireEvent.press(getToggle('Arrow'));
    expect(pressedToggles()).toEqual([]);
    expect(onValueChange).toHaveBeenLastCalledWith([]);
  });

  it('keeps the last toggle on while `required`, without a call', async () => {
    const onPressedChange = jest.fn();
    const onValueChange = jest.fn();
    await render(
      <Toggle.Group defaultValue={['mute']} onValueChange={onValueChange} required>
        <Toggle onPressedChange={onPressedChange} value="mute">
          Mute
        </Toggle>
      </Toggle.Group>,
    );

    await fireEvent.press(getToggle('Mute'));

    expect(isOn('Mute')).toBe(true);
    expect(onPressedChange).not.toHaveBeenCalled();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('turns several on with `multiple`, and off but the last with `required`', async () => {
    await render(<ToolGroup multiple required />);

    await fireEvent.press(getToggle('Draw'));
    expect(pressedToggles()).toEqual(['Select', 'Draw']);

    await fireEvent.press(getToggle('Select'));
    await fireEvent.press(getToggle('Draw'));
    expect(pressedToggles()).toEqual(['Draw']);
  });

  it('holds a controlled value that a press on the active toggle never empties', async () => {
    function Tools() {
      const [tool, setTool] = useState('Select');

      return (
        <ToolGroup onValueChange={([nextTool]) => setTool(nextTool)} required value={[tool]} />
      );
    }

    await render(<Tools />);

    await fireEvent.press(getToggle('Arrow'));
    await fireEvent.press(getToggle('Arrow'));

    expect(pressedToggles()).toEqual(['Arrow']);
  });

  it('joins its toggles into one control with `outline`, and sets the others apart', async () => {
    const { rerender } = await render(<ToolGroup />);
    expect(getToggle('Select').props.className).toContain('rounded-e-none');
    expect(getToggle('Select').props.className).not.toContain('border-s-0');
    expect(getToggle('Arrow').props.className).toContain('rounded-e-none');
    expect(getToggle('Arrow').props.className).toContain('border-s-0');
    expect(getToggle('Draw').props.className).toContain('border-s-0');
    expect(getToggle('Draw').props.className).not.toContain('rounded-e-none');

    await rerender(<ToolGroup orientation="vertical" />);
    expect(getToggle('Arrow').props.className).toContain('border-t-0');
    expect(getToggle('Arrow').props.className).not.toContain('border-s-0');

    await rerender(<ToolGroup variant="ghost" />);
    expect(getToggle('Arrow').props.className).not.toContain('border-s-0');
    expect(getToggle('Arrow').props.className).not.toContain('rounded-e-none');
  });

  it('leaves empty children out of the joined toggles', async () => {
    function Tools({ hasArrow = false }: { hasArrow?: boolean }) {
      return (
        <Toggle.Group>
          {null}
          <Toggle value="Select">Select</Toggle>
          {hasArrow && <Toggle value="Arrow">Arrow</Toggle>}
          <>
            <Toggle value="Draw">Draw</Toggle>
            {false}
          </>
        </Toggle.Group>
      );
    }

    const { rerender } = await render(<Tools />);
    expect(getToggle('Select').props.className).not.toContain('border-s-0');
    expect(getToggle('Select').props.className).toContain('rounded-e-none');
    expect(getToggle('Draw').props.className).toContain('border-s-0');
    expect(getToggle('Draw').props.className).not.toContain('rounded-e-none');

    await rerender(<Tools hasArrow />);
    expect(getToggle('Arrow').props.className).toContain('border-s-0');
    expect(getToggle('Arrow').props.className).toContain('rounded-e-none');
    expect(getToggle('Draw').props.className).not.toContain('rounded-e-none');

    await rerender(<Tools />);
    expect(getToggle('Draw').props.className).toContain('border-s-0');
  });

  it('keeps its toggles mounted when its variant changes', async () => {
    const onUnmount = jest.fn();

    function Tool() {
      useEffect(() => onUnmount, []);

      return <Toggle value="Select">Select</Toggle>;
    }

    const { rerender } = await render(
      <Toggle.Group variant="ghost">
        <Tool />
      </Toggle.Group>,
    );

    await rerender(
      <Toggle.Group>
        <Tool />
      </Toggle.Group>,
    );

    expect(onUnmount).not.toHaveBeenCalled();
  });

  it('refuses a toggle without a value', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});

    await expect(
      render(
        <Toggle.Group>
          <Toggle>All</Toggle>
        </Toggle.Group>,
      ),
    ).rejects.toThrow('must have a value');
  });

  it('gives its size and variant to its toggles, over their own', async () => {
    await render(
      <Toggle.Group size="icon-lg" variant="ghost">
        <Toggle size="lg" value="Select" variant="secondary">
          Select
        </Toggle>
      </Toggle.Group>,
    );

    expect(getToggle('Select').props.className).toContain('size-10');
    expect(getToggle('Select').props.className).not.toContain('bg-secondary');
  });

  it('stops the touch target of each toggle at its neighbors', async () => {
    const { rerender } = await render(<ToolGroup size="icon" />);
    expect(getToggle('Arrow').props.hitSlop).toEqual({ bottom: 4, top: 4 });

    await rerender(<ToolGroup orientation="vertical" size="icon" />);
    expect(getToggle('Arrow').props.hitSlop).toEqual({ left: 4, right: 4 });
  });

  it('disables every toggle', async () => {
    await render(<ToolGroup disabled />);

    for (const toggle of screen.getAllByRole('togglebutton')) {
      expect(toggle).toBeDisabled();
    }
  });
});
