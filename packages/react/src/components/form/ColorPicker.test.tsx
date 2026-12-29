import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ColorPicker, type ColorPickerProps } from './ColorPicker';

afterEach(() => {
  vi.unstubAllGlobals();
});

const controls = (
  <ColorPicker.Content>
    <ColorPicker.Area />
    <ColorPicker.EyeDropper aria-label="Pick from screen" />
    <ColorPicker.HueSlider aria-label="Hue" />
    <ColorPicker.AlphaSlider aria-label="Alpha" />
    <ColorPicker.FormatSelect />
    <ColorPicker.Input />
  </ColorPicker.Content>
);

function change(element: HTMLElement, value: number | string) {
  fireEvent.change(element, { target: { value: String(value) } });
}

function ControlledPicker({ value: initialValue, ...props }: ColorPickerProps) {
  const [value, setValue] = React.useState(initialValue);

  return (
    <ColorPicker
      inline
      {...props}
      onValueChange={(nextValue) => {
        setValue(nextValue);
        props.onValueChange?.(nextValue);
      }}
      value={value}
    >
      {controls}
    </ColorPicker>
  );
}

function fieldValues() {
  return screen.getAllByRole<HTMLInputElement>('textbox').map((field) => field.value);
}

/** The browser's API, which jsdom lacks. */
function stubEyeDropper(open: () => Promise<{ sRGBHex: string }>) {
  vi.stubGlobal(
    'EyeDropper',
    class {
      open = open;
    },
  );
}

describe('ColorPicker value', () => {
  it('reports an edit in the current format', () => {
    const handleValueChange = vi.fn();

    render(
      <ColorPicker
        defaultFormat="rgb"
        defaultValue="#3b82f6"
        inline
        onValueChange={handleValueChange}
      >
        {controls}
      </ColorPicker>,
    );

    change(screen.getByRole('textbox', { name: /Red/ }), 10);
    expect(handleValueChange).toHaveBeenLastCalledWith('rgb(10, 130, 246)');

    change(screen.getByRole('textbox', { name: /Alpha/ }), 50);
    expect(handleValueChange).toHaveBeenLastCalledWith('rgba(10, 130, 246, 0.5)');
  });

  it.each([
    ['rgb', /Blue/, 0, 'rgb(59, 130, 0)'],
    ['hsl', /Lightness/, 50, 'hsl(217, 91%, 50%)'],
    ['hsb', /Brightness/, 50, 'hsb(217, 76%, 50%)'],
    ['hex', /Hex/, '#00ff00', '#00ff00'],
  ] as const)('edits a %s field', (format, name, value, expected) => {
    const handleValueChange = vi.fn();

    render(
      <ControlledPicker defaultFormat={format} onValueChange={handleValueChange} value="#3b82f6" />,
    );

    change(screen.getByRole('textbox', { name }), value);

    expect(handleValueChange).toHaveBeenCalledExactlyOnceWith(expected);
  });

  it('clamps a number outside the channel and ignores text that is not a number', () => {
    const handleValueChange = vi.fn();

    render(
      <ColorPicker defaultFormat="rgb" inline onValueChange={handleValueChange}>
        {controls}
      </ColorPicker>,
    );

    for (const value of [256, -1, 'red', '']) {
      change(screen.getByRole('textbox', { name: /Red/ }), value);
    }

    expect(handleValueChange.mock.calls).toEqual([['rgb(255, 0, 0)'], ['rgb(0, 0, 0)']]);
  });

  it('reports the alpha of a translucent color in hex', () => {
    const handleValueChange = vi.fn();

    render(<ControlledPicker onValueChange={handleValueChange} value="#3b82f6" />);

    change(screen.getByLabelText('Alpha'), 50);
    expect(handleValueChange).toHaveBeenLastCalledWith('#3b82f680');
    expect(fieldValues()).toEqual(['#3b82f6', '50']);

    change(screen.getByLabelText('Alpha'), 100);
    expect(handleValueChange).toHaveBeenLastCalledWith('#3b82f6');
  });

  it('keeps the exact alpha and the hue that its own text cannot hold', () => {
    render(<ControlledPicker value="#888" />);

    const hue = screen.getByLabelText('Hue');

    change(screen.getByLabelText('Alpha'), 40);
    change(hue, 200);

    expect(hue).toHaveValue('200');
    expect(fieldValues()).toEqual(['#888888', '40']);
  });

  it('edits the hue of a grey from the HSB field', () => {
    render(<ControlledPicker defaultFormat="hsb" value="#888888" />);

    change(screen.getByRole('textbox', { name: /Hue/ }), 200);

    expect(screen.getByLabelText('Hue')).toHaveValue('200');
  });

  it('edits the hue of a grey from the HSL field', () => {
    const handleValueChange = vi.fn();

    render(
      <ControlledPicker defaultFormat="hsl" onValueChange={handleValueChange} value="#888888" />,
    );

    change(screen.getByRole('textbox', { name: /Hue/ }), 200);

    expect(screen.getByLabelText('Hue')).toHaveValue('200');
    expect(fieldValues()).toEqual(['200', '0', '53', '100']);
    expect(handleValueChange).toHaveBeenLastCalledWith('hsl(200, 0%, 53%)');
  });

  it.each([0, 100])('keeps the HSL saturation through a lightness of %s', (lightness) => {
    render(<ControlledPicker defaultFormat="hsl" value="hsl(200, 60%, 50%)" />);

    const lightnessField = screen.getByRole('textbox', { name: /Lightness/ });

    change(lightnessField, lightness);
    change(screen.getByLabelText('Alpha'), 40);
    expect(fieldValues()).toEqual(['200', '60', String(lightness), '40']);

    change(lightnessField, 50);
    expect(fieldValues()).toEqual(['200', '60', '50', '40']);
  });

  it('runs the handler of a channel slider along with its own, unless it is disabled', () => {
    const handleHueChange = vi.fn();
    const handleValueChange = vi.fn();

    render(
      <ColorPicker defaultValue="#ff0000" inline onValueChange={handleValueChange}>
        <ColorPicker.HueSlider onValueChange={handleHueChange} />
        <ColorPicker.AlphaSlider disabled />
      </ColorPicker>,
    );

    change(screen.getByLabelText('Hue'), 120);

    expect(handleHueChange).toHaveBeenCalledExactlyOnceWith([120], expect.anything());
    expect(handleValueChange).toHaveBeenCalledExactlyOnceWith('#00ff00');
    expect(screen.getByLabelText('Hue')).toBeEnabled();
    expect(screen.getByLabelText('Alpha')).toBeDisabled();
  });

  it('reports an HSB edit too small to change the RGB color', () => {
    const handleValueChange = vi.fn();

    render(
      <ColorPicker
        defaultFormat="hsb"
        defaultValue="#05070a"
        inline
        onValueChange={handleValueChange}
      >
        {controls}
      </ColorPicker>,
    );

    for (const hue of [212, 211, 210]) {
      change(screen.getByRole('textbox', { name: /Hue/ }), hue);
    }

    expect(handleValueChange.mock.calls).toEqual([
      ['hsb(212, 50%, 4%)'],
      ['hsb(211, 50%, 4%)'],
      ['hsb(210, 50%, 4%)'],
    ]);
  });

  it('picks from the screen and keeps the alpha', async () => {
    stubEyeDropper(() => Promise.resolve({ sRGBHex: '#16a34a' }));

    render(
      <ColorPicker defaultValue="#3b82f680" inline>
        {controls}
      </ColorPicker>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Pick from screen' }));

    expect(await screen.findByDisplayValue('#16a34a')).toBeInTheDocument();
    expect(fieldValues()).toEqual(['#16a34a', '50']);
  });

  it('falls back to black for a value that is not a color', () => {
    render(<ControlledPicker value="not-a-color" />);

    expect(fieldValues()).toEqual(['#000000', '100']);
  });

  it('shows the value the app gives, not the edit it ignored', () => {
    const { rerender } = render(
      <ColorPicker inline value="#3b82f6">
        {controls}
      </ColorPicker>,
    );

    change(screen.getByRole('textbox', { name: /Hex/ }), '#00ff00');
    expect(fieldValues()).toEqual(['#3b82f6', '100']);

    rerender(
      <ColorPicker inline value="#ff000080">
        {controls}
      </ColorPicker>,
    );
    expect(fieldValues()).toEqual(['#ff0000', '50']);
  });
});

describe('ColorPicker.EyeDropper', () => {
  it("runs the consumer's onClick first, which can prevent the pick", () => {
    const open = vi.fn(() => Promise.resolve({ sRGBHex: '#16a34a' }));
    stubEyeDropper(open);

    render(
      <ColorPicker inline>
        <ColorPicker.EyeDropper onClick={(event) => event.preventDefault()} variant="ghost" />
      </ColorPicker>,
    );
    const button = screen.getByRole('button', { name: 'Pick from screen' });

    fireEvent.click(button);

    expect(open).not.toHaveBeenCalled();
    expect(button).toHaveAttribute('data-variant', 'ghost');
  });

  it('warns about a failure, but not when the user cancels', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const open = vi
      .fn<() => Promise<{ sRGBHex: string }>>()
      .mockRejectedValueOnce(new DOMException('Canceled', 'AbortError'))
      .mockRejectedValueOnce(new DOMException('Failed', 'OperationError'));
    stubEyeDropper(open);

    render(
      <ColorPicker inline>
        <ColorPicker.EyeDropper />
      </ColorPicker>,
    );

    fireEvent.click(screen.getByRole('button'));
    fireEvent.click(screen.getByRole('button'));

    await waitFor(() => expect(warn).toHaveBeenCalled());
    expect(warn).toHaveBeenCalledExactlyOnceWith(
      'EyeDropper error:',
      expect.objectContaining({ name: 'OperationError' }),
    );
    warn.mockRestore();
  });

  it('hydrates the HTML of a server, which has no eye dropper', async () => {
    const picker = (
      <ColorPicker inline>
        <ColorPicker.EyeDropper />
      </ColorPicker>
    );
    const container = document.createElement('div');
    container.innerHTML = renderToString(picker);
    stubEyeDropper(() => Promise.resolve({ sRGBHex: '#16a34a' }));
    const handleRecoverableError = vi.fn();

    const root = await act(() =>
      hydrateRoot(container, picker, { onRecoverableError: handleRecoverableError }),
    );

    expect(handleRecoverableError).not.toHaveBeenCalled();
    expect(container.querySelector('button')).not.toBeNull();
    act(() => root.unmount());
  });
});

describe('ColorPicker typing', () => {
  it('lets a channel be cleared and typed again', () => {
    const handleValueChange = vi.fn();

    render(
      <ColorPicker
        defaultFormat="rgb"
        defaultValue="#3b82f6"
        inline
        onValueChange={handleValueChange}
      >
        {controls}
      </ColorPicker>,
    );

    const red = screen.getByRole('textbox', { name: /Red/ });

    fireEvent.focus(red);
    change(red, '');
    expect(red).toHaveValue('');
    expect(handleValueChange).not.toHaveBeenCalled();

    change(red, 12);
    expect(handleValueChange).toHaveBeenLastCalledWith('rgb(12, 130, 246)');

    change(red, '');
    fireEvent.blur(red);
    expect(red).toHaveValue('12');
  });

  it('runs its own blur along with a handler passed to ColorPicker.Input', () => {
    const handleBlur = vi.fn();

    render(
      <ColorPicker defaultFormat="rgb" defaultValue="#3b82f6" inline>
        <ColorPicker.Input onBlur={handleBlur} withoutAlpha />
      </ColorPicker>,
    );

    const red = screen.getByRole('textbox', { name: /Red/ });

    fireEvent.focus(red);
    change(red, '');
    fireEvent.blur(red);

    expect(red).toHaveValue('59');
    expect(handleBlur).toHaveBeenCalled();
  });

  it('lets the hex be typed one character at a time', () => {
    const handleValueChange = vi.fn();

    render(<ControlledPicker onValueChange={handleValueChange} value="#3b82f6" />);

    const hex = screen.getByRole('textbox', { name: /Hex/ });

    fireEvent.focus(hex);
    for (const text of ['#', '#1', '#16a', '#16a3', '#16a34a']) {
      change(hex, text);
      expect(hex).toHaveValue(text);
    }

    expect(handleValueChange).toHaveBeenLastCalledWith('#16a34a');

    change(hex, '#16a3f');
    fireEvent.blur(hex);
    expect(hex).toHaveValue('#16a34a');
  });
});

describe('ColorPicker hex alpha', () => {
  it.each([
    ['#16a34a80', '#16a34a80', '50'],
    ['#16a8', '#1166aa88', '53'],
    ['rgba(22, 163, 74, 0.4)', '#16a34a66', '40'],
  ])('takes the alpha of a pasted %s', (text, expected, alpha) => {
    const handleValueChange = vi.fn();

    render(<ControlledPicker onValueChange={handleValueChange} value="#3b82f6" />);

    change(screen.getByRole('textbox', { name: /Hex/ }), text);

    expect(handleValueChange).toHaveBeenLastCalledWith(expected);
    expect(screen.getByRole('textbox', { name: /Alpha/ })).toHaveValue(alpha);
  });

  it('keeps the alpha through a six-digit hex, whose first four digits have one', () => {
    const handleValueChange = vi.fn();

    render(<ControlledPicker onValueChange={handleValueChange} value="#3b82f680" />);

    for (const text of ['#16a', '#16a3', '#16a34', '#16a34a']) {
      change(screen.getByRole('textbox', { name: /Hex/ }), text);
    }

    expect(handleValueChange).toHaveBeenLastCalledWith('#16a34a80');
  });

  it('drops a typed alpha when the input has none', () => {
    const handleValueChange = vi.fn();

    render(
      <ColorPicker inline onValueChange={handleValueChange}>
        <ColorPicker.Input withoutAlpha />
      </ColorPicker>,
    );

    change(screen.getByRole('textbox'), '#16a34a80');

    expect(handleValueChange).toHaveBeenCalledExactlyOnceWith('#16a34a');
  });
});

describe('ColorPicker names', () => {
  it('names its icon button, sliders and format select, and lets a prop replace the names', () => {
    vi.stubGlobal('EyeDropper', class {});

    render(
      <ColorPicker inline>
        <ColorPicker.Content>
          <ColorPicker.Area />
          <ColorPicker.EyeDropper />
          <ColorPicker.HueSlider />
          <ColorPicker.AlphaSlider aria-label="Opacity" />
          <ColorPicker.FormatSelect />
        </ColorPicker.Content>
      </ColorPicker>,
    );

    expect(screen.getByRole('slider', { name: 'Saturation and brightness' })).toBeInTheDocument();
    // The slider thumbs stay hidden until Base UI measures them, which jsdom can't.
    expect(screen.getByLabelText('Hue')).toHaveAttribute('type', 'range');
    expect(screen.getByLabelText('Opacity')).toHaveAttribute('type', 'range');
    expect(screen.getByRole('combobox', { name: 'Color format' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pick from screen' })).toBeInTheDocument();
  });

  it('names its popup, and lets a prop replace the name', () => {
    const renderPicker = (name?: string) => (
      <ColorPicker open>
        <ColorPicker.Trigger>Pick a color</ColorPicker.Trigger>
        <ColorPicker.Content {...(name && { 'aria-label': name })}>
          <ColorPicker.HueSlider />
        </ColorPicker.Content>
      </ColorPicker>
    );
    const { rerender } = render(renderPicker());

    expect(screen.getByRole('dialog', { name: 'Color picker' })).toBeInTheDocument();

    rerender(renderPicker('Brand color'));
    expect(screen.getByRole('dialog', { name: 'Brand color' })).toBeInTheDocument();
  });

  it('puts the name and id of ColorPicker.Input on its group, or on the hex when alone', () => {
    const renderInput = (props: { format: 'hex' | 'rgb'; withoutAlpha?: boolean }) => (
      <ColorPicker format={props.format} inline>
        <ColorPicker.Input aria-label="Brand" id="brand" withoutAlpha={props.withoutAlpha} />
      </ColorPicker>
    );
    const { container, rerender } = render(renderInput({ format: 'rgb' }));

    expect(screen.getByRole('group', { name: 'Brand' })).toHaveAttribute('id', 'brand');
    expect(container.querySelectorAll('#brand')).toHaveLength(1);
    expect(screen.getByRole('textbox', { name: /Red/ })).toBeInTheDocument();
    expect(screen.queryByRole('textbox', { name: 'Brand' })).toBeNull();

    rerender(renderInput({ format: 'hex', withoutAlpha: true }));

    expect(screen.getByRole('textbox', { name: 'Brand' })).toHaveAttribute('id', 'brand');
    expect(container.querySelectorAll('#brand')).toHaveLength(1);
  });
});

describe('ColorPicker.Input fieldLabels', () => {
  it.each([
    ['rgb', ['Rouge', 'Vert', 'Bleu', 'Alpha transparency percentage']],
    ['hsl', ['Teinte', 'Saturation percentage (0-100)', 'Clarté', 'Alpha transparency percentage']],
    ['hex', ['Code', 'Alpha transparency percentage']],
  ] as const)('replaces the names of the %s fields given', (format, names) => {
    render(
      <ColorPicker format={format} inline>
        <ColorPicker.Input
          fieldLabels={{
            blue: 'Bleu',
            green: 'Vert',
            hex: 'Code',
            hue: 'Teinte',
            lightness: 'Clarté',
            red: 'Rouge',
          }}
        />
      </ColorPicker>,
    );

    expect(screen.getAllByRole('textbox').map((field) => field.getAttribute('aria-label'))).toEqual(
      names,
    );
  });
});

describe('ColorPicker format', () => {
  it('follows the format prop', () => {
    const { rerender } = render(
      <ColorPicker defaultValue="#3b82f6" format="hex" inline>
        {controls}
      </ColorPicker>,
    );

    rerender(
      <ColorPicker defaultValue="#3b82f6" format="rgb" inline>
        {controls}
      </ColorPicker>,
    );

    expect(fieldValues()).toEqual(['59', '130', '246', '100']);
  });
});

describe('ColorPicker open', () => {
  it('does not call onOpenChange when the open prop changes', () => {
    const handleOpenChange = vi.fn();
    const renderPicker = (open: boolean) => (
      <ColorPicker onOpenChange={handleOpenChange} open={open}>
        <ColorPicker.Trigger>Pick a color</ColorPicker.Trigger>
        {controls}
      </ColorPicker>
    );
    const { rerender } = render(renderPicker(false));

    rerender(renderPicker(true));

    expect(screen.getByLabelText('Hue')).toBeInTheDocument();
    expect(handleOpenChange).not.toHaveBeenCalled();
  });
});

describe('ColorPicker.Area', () => {
  it('picks while the pointer is down and stops when the drag is cancelled', () => {
    const handleValueChange = vi.fn();
    const { container } = render(
      <ColorPicker defaultFormat="hsb" inline onValueChange={handleValueChange}>
        {controls}
      </ColorPicker>,
    );
    const area = container.querySelector<HTMLElement>('[data-slot="color-picker-area"]')!;
    // jsdom has neither layout nor pointer capture.
    let isCaptured = false;
    area.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100);
    area.setPointerCapture = () => (isCaptured = true);
    area.hasPointerCapture = () => isCaptured;

    fireEvent.pointerMove(area, { clientX: 10, clientY: 10 });
    expect(handleValueChange).not.toHaveBeenCalled();

    fireEvent.pointerDown(area, { clientX: 20, clientY: 20 });
    expect(screen.getByRole('slider', { name: 'Saturation and brightness' })).toHaveFocus();
    // Its default would move the focus to the popup.
    expect(fireEvent.mouseDown(area)).toBe(false);
    fireEvent.pointerMove(area, { clientX: 150, clientY: 40 });
    fireEvent.pointerCancel(area);
    isCaptured = false;
    fireEvent.pointerMove(area, { clientX: 50, clientY: 50 });

    expect(handleValueChange.mock.calls).toEqual([['hsb(0, 20%, 80%)'], ['hsb(0, 100%, 60%)']]);
  });

  it('moves with the arrow keys, ten steps with Shift', () => {
    const handleValueChange = vi.fn();

    render(
      <ColorPicker
        defaultFormat="hsb"
        defaultValue="hsb(0, 50%, 50%)"
        inline
        onValueChange={handleValueChange}
      >
        {controls}
      </ColorPicker>,
    );

    const area = screen.getByRole('slider', { name: 'Saturation and brightness' });

    expect(area).toHaveAttribute('tabindex', '0');
    expect(area).toHaveAttribute('aria-roledescription', '2D color area');
    expect(area).toHaveAttribute('aria-valuetext', 'Saturation 50%, brightness 50%');

    fireEvent.keyDown(area, { key: 'ArrowRight' });
    expect(handleValueChange).toHaveBeenLastCalledWith('hsb(0, 51%, 50%)');

    fireEvent.keyDown(area, { key: 'ArrowUp', shiftKey: true });
    expect(handleValueChange).toHaveBeenLastCalledWith('hsb(0, 51%, 60%)');

    fireEvent.keyDown(area, { key: 'ArrowLeft' });
    fireEvent.keyDown(area, { key: 'ArrowDown' });
    expect(handleValueChange).toHaveBeenLastCalledWith('hsb(0, 50%, 59%)');
  });

  it('jumps with Home, End and the page keys', () => {
    const handleValueChange = vi.fn();

    render(
      <ColorPicker
        defaultFormat="hsb"
        defaultValue="hsb(0, 50%, 50%)"
        inline
        onValueChange={handleValueChange}
      >
        {controls}
      </ColorPicker>,
    );

    const area = screen.getByRole('slider', { name: 'Saturation and brightness' });

    for (const key of ['End', 'PageUp', 'Home', 'PageDown', 'Tab']) {
      fireEvent.keyDown(area, { key });
    }

    expect(handleValueChange.mock.calls).toEqual([
      ['hsb(0, 100%, 50%)'],
      ['hsb(0, 100%, 60%)'],
      ['hsb(0, 0%, 60%)'],
      ['hsb(0, 0%, 50%)'],
    ]);
  });

  it('picks nothing with the right button', () => {
    const handleValueChange = vi.fn();
    const { container } = render(
      <ColorPicker defaultValue="#3b82f6" inline onValueChange={handleValueChange}>
        {controls}
      </ColorPicker>,
    );
    const area = container.querySelector<HTMLElement>('[data-slot="color-picker-area"]')!;

    fireEvent.pointerDown(area, { button: 2, clientX: 20, clientY: 20 });

    expect(handleValueChange).not.toHaveBeenCalled();
  });

  it('picks nothing from a touch the app prevented', () => {
    const handleValueChange = vi.fn();
    const { container } = render(
      <ColorPicker defaultValue="#3b82f6" inline onValueChange={handleValueChange}>
        <ColorPicker.Area onPointerDown={(event) => event.preventDefault()} />
      </ColorPicker>,
    );
    const area = container.querySelector<HTMLElement>('[data-slot="color-picker-area"]')!;
    // A browser captures a touch before the handlers run.
    let isCaptured = true;
    area.hasPointerCapture = () => isCaptured;
    area.releasePointerCapture = () => (isCaptured = false);

    fireEvent.pointerDown(area, { clientX: 20, clientY: 20 });
    fireEvent.pointerMove(area, { clientX: 50, clientY: 50 });

    expect(handleValueChange).not.toHaveBeenCalled();
  });
});

describe('ColorPicker in a form', () => {
  it('submits its color under its name, before any edit too', () => {
    const { container } = render(
      <form>
        <ColorPicker defaultValue="#3b82f6" inline name="brand">
          {controls}
        </ColorPicker>
        <ColorPicker disabled inline name="off">
          {controls}
        </ColorPicker>
      </form>,
    );
    const submitted = () => [...new FormData(container.querySelector('form')!).entries()];

    expect(submitted()).toEqual([['brand', '#3b82f6']]);

    change(screen.getAllByRole('textbox', { name: /Hex/ })[0], '#00ff00');

    expect(submitted()).toEqual([['brand', '#00ff00']]);

    change(screen.getAllByLabelText('Alpha')[0], 40);

    expect(submitted()).toEqual([['brand', '#00ff0066']]);
  });
});

describe('ColorPicker readOnly', () => {
  it.each(['hex', 'rgb', 'hsl', 'hsb'] as const)('blocks every edit in %s', (format) => {
    vi.stubGlobal('EyeDropper', class {});
    const handleValueChange = vi.fn();
    const { container } = render(
      <ColorPicker
        defaultFormat={format}
        defaultValue="#3b82f6"
        inline
        onValueChange={handleValueChange}
        readOnly
      >
        {controls}
      </ColorPicker>,
    );
    const area = container.querySelector('[data-slot="color-picker-area"]')!;
    area.setPointerCapture = vi.fn();

    const before = fieldValues();

    fireEvent.pointerDown(area, { clientX: 10, clientY: 10 });
    for (const slider of [screen.getByLabelText('Hue'), screen.getByLabelText('Alpha')])
      change(slider, 10);
    for (const field of screen.getAllByRole('textbox')) {
      expect(field).toHaveAttribute('readonly');
      change(field, format === 'hex' ? '#000000' : 10);
    }

    expect(handleValueChange).not.toHaveBeenCalled();
    expect(fieldValues()).toEqual(before);
    expect(screen.getByRole('button', { name: 'Pick from screen' })).toBeDisabled();
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-readonly', 'true');
  });
});

describe('ColorPicker', () => {
  it('renders the trigger as a styled button that opens the content', async () => {
    render(
      <ColorPicker defaultValue="#ff0000">
        <ColorPicker.Trigger variant="outline">
          <ColorPicker.Swatch />
          Pick a color
        </ColorPicker.Trigger>
        <ColorPicker.Content>
          <ColorPicker.Area />
        </ColorPicker.Content>
      </ColorPicker>,
    );

    const trigger = screen.getByRole('button', { name: /Pick a color/ });
    expect(trigger).toHaveAttribute('data-slot', 'color-picker-trigger');
    expect(screen.getByRole('img', { name: /Current color/ })).toBeInTheDocument();

    fireEvent.click(trigger);

    expect(
      await screen.findByText((_, element) =>
        Boolean(element?.matches('[data-slot="color-picker-area"]')),
      ),
    ).toBeInTheDocument();
  });

  it('renders inline parts on the element passed to render', () => {
    render(
      <ColorPicker defaultValue="#00ff00" inline>
        <ColorPicker.Swatch render={<span />} />
      </ColorPicker>,
    );

    const swatch = screen.getByRole('img', { name: /Current color/ });
    expect(swatch.tagName).toBe('SPAN');
  });

  it("keeps the swatch's own style next to its color", () => {
    render(
      <ColorPicker defaultValue="#00ff00" inline>
        <ColorPicker.Swatch style={{ width: 99 }} />
      </ColorPicker>,
    );

    expect(screen.getByRole('img')).toHaveStyle({
      backgroundColor: 'rgb(0, 255, 0)',
      width: '99px',
    });
  });

  it('gives its root and its input a slot', () => {
    const { container } = render(
      <ColorPicker inline>
        <ColorPicker.Input />
      </ColorPicker>,
    );

    expect(
      container.querySelector('[data-slot=color-picker] > [data-slot=color-picker-input]'),
    ).not.toBeNull();
  });

  it('logs no React error for the props of a popover inline, nor for a disabled field', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const renderPicker = (value: string) => (
      <ColorPicker disabled inline value={value}>
        <ColorPicker.Content
          alignOffset={4}
          anchor={null}
          finalFocus={false}
          initialFocus={false}
          portalProps={{ keepMounted: true }}
        >
          <ColorPicker.Input />
        </ColorPicker.Content>
      </ColorPicker>
    );
    const { rerender } = render(renderPicker('#111111'));

    // React checks the props of a fragment only when it updates.
    rerender(renderPicker('#222222'));

    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });

  it('lets ColorPicker.Input be disabled on its own', () => {
    render(
      <ColorPicker inline>
        <ColorPicker.Input disabled withoutAlpha />
      </ColorPicker>,
    );

    expect(screen.getByRole('textbox')).toBeDisabled();
  });
});
