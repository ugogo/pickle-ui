import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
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

  it('ignores a number outside the channel', () => {
    const handleValueChange = vi.fn();

    render(
      <ColorPicker defaultFormat="rgb" inline onValueChange={handleValueChange}>
        {controls}
      </ColorPicker>,
    );

    for (const value of [256, -1, 'red', '']) {
      change(screen.getByRole('textbox', { name: /Red/ }), value);
    }

    expect(handleValueChange).not.toHaveBeenCalled();
  });

  it('keeps the alpha and the hue that its own text cannot hold', () => {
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
    vi.stubGlobal(
      'EyeDropper',
      class {
        open = () => Promise.resolve({ sRGBHex: '#16a34a' });
      },
    );

    render(
      <ColorPicker defaultValue="#3b82f680" inline>
        {controls}
      </ColorPicker>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Pick from screen' }));

    expect(await screen.findByDisplayValue('#16a34a')).toBeInTheDocument();
    expect(fieldValues()).toEqual(['#16a34a', '50']);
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
    let captured = false;
    area.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100);
    area.setPointerCapture = () => (captured = true);
    area.hasPointerCapture = () => captured;

    fireEvent.pointerMove(area, { clientX: 10, clientY: 10 });
    expect(handleValueChange).not.toHaveBeenCalled();

    fireEvent.pointerDown(area, { clientX: 20, clientY: 20 });
    fireEvent.pointerMove(area, { clientX: 150, clientY: 40 });
    fireEvent.pointerCancel(area);
    captured = false;
    fireEvent.pointerMove(area, { clientX: 50, clientY: 50 });

    expect(handleValueChange.mock.calls).toEqual([['hsb(0, 20%, 80%)'], ['hsb(0, 100%, 60%)']]);
  });

  it('picks nothing from a touch the app prevented', () => {
    const handleValueChange = vi.fn();
    const { container } = render(
      <ColorPicker inline onValueChange={handleValueChange}>
        <ColorPicker.Area onPointerDown={(event) => event.preventDefault()} />
      </ColorPicker>,
    );
    const area = container.querySelector<HTMLElement>('[data-slot="color-picker-area"]')!;
    // A browser captures a touch before the handlers run.
    let captured = true;
    area.hasPointerCapture = () => captured;
    area.releasePointerCapture = () => (captured = false);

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

  it('lets ColorPicker.Input be disabled on its own', () => {
    render(
      <ColorPicker inline>
        <ColorPicker.Input disabled withoutAlpha />
      </ColorPicker>,
    );

    expect(screen.getByRole('textbox')).toBeDisabled();
  });
});
