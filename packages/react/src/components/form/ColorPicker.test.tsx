import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ColorPicker, type ColorPickerInputProps, type ColorPickerProps } from './ColorPicker';

async function chooseFormat(name: string) {
  fireEvent.click(screen.getByRole('combobox'));
  const option = await screen.findByRole('option', { name });

  // Base UI only commits a click that started on the item.
  fireEvent.pointerDown(option);
  fireEvent.click(option);
}

function getArea() {
  const area = document.querySelector<HTMLElement>('[data-slot="color-picker-area"]');

  if (!area) {
    throw new Error('The area is not rendered');
  }

  // jsdom lays nothing out and has no pointer capture.
  area.getBoundingClientRect = () => new DOMRect(0, 0, 200, 100);
  area.setPointerCapture = vi.fn();

  return area;
}

function getInputs() {
  return screen.getAllByRole('textbox').map((input) => input.getAttribute('aria-label'));
}

function Picker({ input, ...props }: ColorPickerProps & { input?: ColorPickerInputProps }) {
  return (
    <ColorPicker inline {...props}>
      <ColorPicker.Swatch />
      <ColorPicker.Area />
      <ColorPicker.EyeDropper aria-label="Pick from the screen" />
      <ColorPicker.HueSlider aria-label="Hue" />
      <ColorPicker.AlphaSlider aria-label="Alpha" />
      <ColorPicker.FormatSelect />
      <ColorPicker.Input {...input} />
    </ColorPicker>
  );
}

function type(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

afterEach(() => {
  delete window.EyeDropper;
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

  it('calls onValueChange when a channel input is edited', () => {
    const onValueChange = vi.fn();
    render(<Picker defaultFormat="rgb" defaultValue="#000000" onValueChange={onValueChange} />);

    type('Green color component (0-255)', '128');

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('rgb(0, 128, 0)');
    expect(screen.getByLabelText('Green color component (0-255)')).toHaveValue('128');
    expect(screen.getByRole('img')).toHaveAccessibleName('Current color: rgb(0, 128, 0)');
  });

  it('ignores a channel value outside its range', () => {
    const onValueChange = vi.fn();
    render(<Picker defaultFormat="rgb" defaultValue="#102030" onValueChange={onValueChange} />);

    type('Red color component (0-255)', '256');
    type('Alpha transparency percentage', '');

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Red color component (0-255)')).toHaveValue('16');
    expect(screen.getByLabelText('Alpha transparency percentage')).toHaveValue('100');
  });

  it('reads a color typed in the hex input and keeps the alpha', () => {
    const onValueChange = vi.fn();
    render(<Picker defaultValue="#000000" onValueChange={onValueChange} />);

    type('Alpha transparency percentage', '50');
    type('Hex color value', '#00ff0');
    type('Hex color value', '#00ff00');

    expect(onValueChange).toHaveBeenLastCalledWith('#00ff00');
    expect(onValueChange).toHaveBeenCalledTimes(2);
    expect(screen.getByLabelText('Alpha transparency percentage')).toHaveValue('50');
  });

  it('moves the color with the sliders and the area', () => {
    const onValueChange = vi.fn();
    render(<Picker defaultFormat="hsb" defaultValue="#ff0000" onValueChange={onValueChange} />);

    fireEvent.change(screen.getByLabelText('Hue'), { target: { value: '120' } });
    expect(onValueChange).toHaveBeenLastCalledWith('hsb(120, 100%, 100%)');

    fireEvent.change(screen.getByLabelText('Alpha'), { target: { value: '50' } });
    expect(onValueChange).toHaveBeenLastCalledWith('hsba(120, 100%, 100%, 0.5)');

    fireEvent.pointerDown(getArea(), { clientX: 50, clientY: 25 });
    expect(onValueChange).toHaveBeenLastCalledWith('hsba(120, 25%, 75%, 0.5)');
  });

  it('keeps the hue of a grey, so the next saturation returns to it', () => {
    render(<Picker defaultFormat="hsb" defaultValue="#0080ff" />);

    type('Saturation percentage (0-100)', '0');
    expect(screen.getByLabelText('Hue degree (0-360)')).toHaveValue('210');

    type('Saturation percentage (0-100)', '100');
    expect(screen.getByRole('img')).toHaveAccessibleName('Current color: hsb(210, 100%, 100%)');
  });

  it('renders the inputs of each format', () => {
    const { rerender } = render(<Picker format="hex" />);
    expect(getInputs()).toEqual(['Hex color value', 'Alpha transparency percentage']);
    expect(screen.getByLabelText('Hex color value')).toHaveAttribute('placeholder', '#000000');

    rerender(<Picker format="rgb" />);

    expect(getInputs()).toEqual([
      'Red color component (0-255)',
      'Green color component (0-255)',
      'Blue color component (0-255)',
      'Alpha transparency percentage',
    ]);

    rerender(<Picker format="hsl" />);

    expect(getInputs()).toEqual([
      'Hue degree (0-360)',
      'Saturation percentage (0-100)',
      'Lightness percentage (0-100)',
      'Alpha transparency percentage',
    ]);

    rerender(<Picker format="hsb" input={{ withoutAlpha: true }} />);

    expect(getInputs()).toEqual([
      'Hue degree (0-360)',
      'Saturation percentage (0-100)',
      'Brightness percentage (0-100)',
    ]);

    const hue = screen.getByLabelText('Hue degree (0-360)');
    expect(hue).toHaveAttribute('inputmode', 'numeric');
    expect(hue).toHaveAttribute('max', '360');
    expect(hue).toHaveAttribute('min', '0');
    expect(hue).toHaveAttribute('pattern', '[0-9]*');
    expect(hue).toHaveAttribute('placeholder', '0');
    expect(hue.closest('[data-slot="input-group"]')).toHaveClass('tabular-nums');
  });

  it('renders a lone hex input without alpha', () => {
    render(<Picker input={{ className: 'custom-class', withoutAlpha: true }} />);

    const hex = screen.getByLabelText('Hex color value');
    expect(getInputs()).toEqual(['Hex color value']);
    expect(hex.closest('[data-slot="input-group"]')).toBeNull();
    expect(hex.closest('[data-slot="input-control"]')).toHaveClass('font-mono', 'custom-class');
  });

  it('follows a controlled value without calling onValueChange', () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<Picker onValueChange={onValueChange} value="#ff0000" />);
    expect(screen.getByLabelText('Hex color value')).toHaveValue('#ff0000');

    rerender(<Picker onValueChange={onValueChange} value="rgba(0, 0, 255, 0.5)" />);

    expect(screen.getByLabelText('Hex color value')).toHaveValue('#0000ff');
    expect(screen.getByLabelText('Alpha transparency percentage')).toHaveValue('50');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('follows a controlled format without calling onFormatChange', () => {
    const onFormatChange = vi.fn();
    const onValueChange = vi.fn();
    const props = { defaultValue: '#ff0000', onFormatChange, onValueChange };
    const { rerender } = render(<Picker {...props} format="hex" />);

    rerender(<Picker {...props} format="hsl" />);

    expect(screen.getByRole('combobox')).toHaveTextContent('HSL');
    expect(screen.getByLabelText('Lightness percentage (0-100)')).toHaveValue('50');
    expect(screen.getByRole('img')).toHaveAccessibleName('Current color: hsl(0, 100%, 50%)');
    expect(onFormatChange).not.toHaveBeenCalled();

    type('Lightness percentage (0-100)', '25');
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('hsl(0, 100%, 25%)');
  });

  it('follows a controlled open without calling onOpenChange', async () => {
    const onOpenChange = vi.fn();

    const picker = (open: boolean) => (
      <ColorPicker onOpenChange={onOpenChange} open={open}>
        <ColorPicker.Trigger>Pick a color</ColorPicker.Trigger>
        <ColorPicker.Content>
          <ColorPicker.Input />
        </ColorPicker.Content>
      </ColorPicker>
    );

    const { rerender } = render(picker(false));
    expect(screen.queryByLabelText('Hex color value')).toBeNull();

    rerender(picker(true));

    expect(await screen.findByLabelText('Hex color value')).toBeInTheDocument();
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('calls onFormatChange when a format is chosen', async () => {
    const onFormatChange = vi.fn();
    render(<Picker onFormatChange={onFormatChange} />);

    await chooseFormat('RGB');

    expect(onFormatChange).toHaveBeenCalledExactlyOnceWith('rgb');
    expect(screen.getByLabelText('Red color component (0-255)')).toBeInTheDocument();
  });

  it('blocks every edit when read-only and keeps the parts focusable', async () => {
    window.EyeDropper = vi.fn();
    const onFormatChange = vi.fn();
    const onValueChange = vi.fn();

    render(
      <Picker
        defaultFormat="rgb"
        defaultValue="#ff0000"
        onFormatChange={onFormatChange}
        onValueChange={onValueChange}
        readOnly
      />,
    );

    for (const input of screen.getAllByRole('textbox')) {
      expect(input).toHaveAttribute('readonly');
      expect(input).toBeEnabled();
    }

    type('Green color component (0-255)', '128');
    type('Alpha transparency percentage', '50');
    fireEvent.change(screen.getByLabelText('Hue'), { target: { value: '120' } });
    fireEvent.change(screen.getByLabelText('Alpha'), { target: { value: '50' } });
    fireEvent.pointerDown(getArea(), { clientX: 50, clientY: 25 });
    fireEvent.click(screen.getByRole('button', { name: 'Pick from the screen' }));
    await chooseFormat('HSL');

    expect(onValueChange).not.toHaveBeenCalled();
    expect(onFormatChange).not.toHaveBeenCalled();
    expect(window.EyeDropper).not.toHaveBeenCalled();
    expect(screen.getByRole('img')).toHaveAccessibleName('Current color: rgb(255, 0, 0)');
    expect(screen.getByLabelText('Green color component (0-255)')).toHaveValue('0');
    expect(screen.getByLabelText('Hue')).toHaveValue('0');

    const eyeDropper = screen.getByRole('button', { name: 'Pick from the screen' });
    expect(eyeDropper).toHaveAttribute('aria-disabled', 'true');
    expect(eyeDropper).toBeEnabled();
    expect(screen.getByRole('combobox')).toBeEnabled();
  });

  it('sets the color the eye dropper returns and keeps the alpha', async () => {
    window.EyeDropper = class {
      open = () => Promise.resolve({ sRGBHex: '#00ff00' });
    };

    const onValueChange = vi.fn();

    render(
      <Picker
        defaultFormat="rgb"
        defaultValue="rgba(255, 0, 0, 0.5)"
        onValueChange={onValueChange}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Pick from the screen' }));

    expect(await screen.findByRole('img', { name: /rgba\(0, 255, 0, 0.5\)/ })).toBeInTheDocument();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('rgba(0, 255, 0, 0.5)');
  });

  it('disables one input through its own disabled prop', () => {
    render(<Picker input={{ disabled: true }} />);

    expect(screen.getByLabelText('Hex color value')).toBeDisabled();
    expect(screen.getByLabelText('Hue')).toBeEnabled();
  });
});
