import { describe, expect, it, vi } from 'vitest';

import {
  alphaChannel,
  colorChannels,
  type ColorPickerStoreProps,
  createColorPickerStore,
} from './color-picker-state';

function setup(
  initial: Partial<Parameters<typeof createColorPickerStore>[0]> = {},
  props: ColorPickerStoreProps = {},
) {
  const onFormatChange = vi.fn();
  const onOpenChange = vi.fn();
  const onValueChange = vi.fn();
  const listener = vi.fn();

  const propsRef: { current: ColorPickerStoreProps } = {
    current: { onFormatChange, onOpenChange, onValueChange, ...props },
  };

  const store = createColorPickerStore(
    { format: 'hex', open: false, value: '#ff0000', ...initial },
    propsRef,
  );

  store.subscribe(listener);

  return { listener, onFormatChange, onOpenChange, onValueChange, propsRef, store };
}

describe('initial state', () => {
  it('parses the value and derives its HSV', () => {
    const { store } = setup({ format: 'rgb', open: true, value: 'rgba(0, 255, 0, 0.5)' });

    expect(store.getState()).toEqual({
      color: { a: 0.5, b: 0, g: 255, r: 0 },
      format: 'rgb',
      hsv: { a: 0.5, h: 120, s: 100, v: 100 },
      open: true,
    });
  });

  it('starts black when the value is no color', () => {
    const { store } = setup({ value: 'nope' });

    expect(store.getState().color).toEqual({ a: 1, b: 0, g: 0, r: 0 });
  });
});

describe('color transitions', () => {
  it('sets the color from HSV and emits it in the current format', () => {
    const { listener, onValueChange, store } = setup({ format: 'rgb' });

    store.setHsv({ s: 50, v: 100 });

    expect(store.getState().color).toEqual({ a: 1, b: 128, g: 128, r: 255 });
    expect(store.getState().hsv).toEqual({ a: 1, h: 0, s: 50, v: 100 });
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('rgb(255, 128, 128)');
    expect(listener).toHaveBeenCalledOnce();
  });

  it('sets the hue', () => {
    const { onValueChange, store } = setup();

    store.setHsv({ h: 240 });

    expect(store.getState().hsv.h).toBe(240);
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('#0000ff');
  });

  it('sets the color from RGB, keeping the alpha', () => {
    const { onValueChange, store } = setup({ format: 'rgb', value: 'rgba(255, 0, 0, 0.5)' });

    store.setRgb({ b: 255, g: 0, r: 0 });

    expect(store.getState().color).toEqual({ a: 0.5, b: 255, g: 0, r: 0 });
    expect(store.getState().hsv).toEqual({ a: 0.5, h: 240, s: 100, v: 100 });
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('rgba(0, 0, 255, 0.5)');
  });

  it('sets the color and its alpha from a string', () => {
    const { onValueChange, store } = setup();

    store.setString('hsla(120, 100%, 50%, 0.25)');

    expect(store.getState().color).toEqual({ a: 0.25, b: 0, g: 255, r: 0 });
    expect(store.getState().hsv).toEqual({ a: 0.25, h: 120, s: 100, v: 100 });
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('#00ff00');
  });

  it('sets black, keeping the alpha, from a string that is no color', () => {
    const { store } = setup({ value: 'rgba(255, 0, 0, 0.5)' });

    store.setString('nope');

    expect(store.getState().color).toEqual({ a: 0.5, b: 0, g: 0, r: 0 });
  });

  it('does nothing when the color and its HSV stay the same', () => {
    const { listener, onValueChange, store } = setup();

    store.setRgb({ b: 0, g: 0, r: 255 });
    store.setHsv({ s: 100 });
    store.setHsv({ h: 0 });
    store.setAlpha(1);
    store.setString('red');

    expect(onValueChange).not.toHaveBeenCalled();
    expect(listener).not.toHaveBeenCalled();
  });
});

describe('alpha', () => {
  it('sets the alpha of the color and its HSV', () => {
    const { onValueChange, store } = setup({ format: 'hsl' });

    store.setAlpha(0.4);

    expect(store.getState().color.a).toBe(0.4);
    expect(store.getState().hsv.a).toBe(0.4);
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('hsla(0, 100%, 50%, 0.4)');
  });

  it('emits the same hex, which carries no alpha', () => {
    const { onValueChange, store } = setup();

    store.setAlpha(0.4);

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('#ff0000');
  });

  it('keeps the alpha when a controlled value sends that hex back', () => {
    const { store } = setup();

    store.setAlpha(0.4);
    store.setHsv({ h: 120 });
    store.setString('#00ff00', { emit: false });

    expect(store.getState().color).toEqual({ a: 0.4, b: 0, g: 255, r: 0 });
  });
});

describe('hue retention', () => {
  it('keeps the hue of a grey set from RGB', () => {
    const { store } = setup({ value: '#0080ff' });

    store.setRgb({ b: 128, g: 128, r: 128 });
    expect(store.getState().hsv).toEqual({ a: 1, h: 210, s: 0, v: 50 });

    store.setHsv({ s: 100, v: 100 });
    expect(store.getState().color).toEqual({ a: 1, b: 255, g: 128, r: 0 });
  });

  it('keeps the hue of a grey set from a string', () => {
    const { store } = setup({ value: '#0080ff' });

    store.setString('#ffffff', { emit: false });

    expect(store.getState().hsv).toEqual({ a: 1, h: 210, s: 0, v: 100 });
  });

  it('moves the hue of a grey without emitting', () => {
    const { listener, onValueChange, store } = setup({ value: '#808080' });

    store.setHsv({ h: 300 });

    expect(store.getState().hsv.h).toBe(300);
    expect(store.getState().color).toEqual({ a: 1, b: 128, g: 128, r: 128 });
    expect(onValueChange).not.toHaveBeenCalled();
    expect(listener).toHaveBeenCalledOnce();
  });

  it('keeps the HSV when the same RGB comes back', () => {
    const { store } = setup({ value: '#0080ff' });

    store.setHsv({ s: 60, v: 0 });
    store.setRgb({ b: 0, g: 0, r: 0 });
    store.setString('#000000', { emit: false });

    expect(store.getState().hsv).toEqual({ a: 1, h: 210, s: 60, v: 0 });
  });
});

describe('format', () => {
  it('sets the format and emits it, not the value', () => {
    const { listener, onFormatChange, onValueChange, store } = setup();

    store.setFormat('hsb');

    expect(store.getState().format).toBe('hsb');
    expect(onFormatChange).toHaveBeenCalledExactlyOnceWith('hsb');
    expect(onValueChange).not.toHaveBeenCalled();
    expect(listener).toHaveBeenCalledOnce();
  });

  it('emits the next value in the new format', () => {
    const { onValueChange, store } = setup();

    store.setFormat('hsb');
    store.setHsv({ h: 120 });

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('hsb(120, 100%, 100%)');
  });

  it('does nothing when the format stays the same', () => {
    const { listener, onFormatChange, store } = setup();

    store.setFormat('hex');

    expect(onFormatChange).not.toHaveBeenCalled();
    expect(listener).not.toHaveBeenCalled();
  });
});

describe('open', () => {
  it('sets open and emits it once', () => {
    const { listener, onOpenChange, store } = setup();

    store.setOpen(true);
    store.setOpen(true);

    expect(store.getState().open).toBe(true);
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(listener).toHaveBeenCalledOnce();
  });
});

describe('controlled props', () => {
  it('update the state without calling a callback', () => {
    const { listener, onFormatChange, onOpenChange, onValueChange, store } = setup();

    store.setString('#00ff00', { emit: false });
    store.setFormat('rgb', { emit: false });
    store.setOpen(true, { emit: false });

    expect(store.getState()).toMatchObject({
      color: { a: 1, b: 0, g: 255, r: 0 },
      format: 'rgb',
      open: true,
    });

    expect(onValueChange).not.toHaveBeenCalled();
    expect(onFormatChange).not.toHaveBeenCalled();
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(listener).toHaveBeenCalledTimes(3);
  });
});

describe('read-only', () => {
  it('blocks every edit of the color and the format', () => {
    const { listener, onFormatChange, onValueChange, store } = setup({}, { readOnly: true });
    const before = store.getState();

    store.setAlpha(0.5);
    store.setFormat('rgb');
    store.setHsv({ s: 10 });
    store.setHsv({ h: 200 });
    store.setRgb({ b: 1, g: 2, r: 3 });
    store.setString('#00ff00');

    expect(store.getState()).toBe(before);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(onFormatChange).not.toHaveBeenCalled();
    expect(listener).not.toHaveBeenCalled();
  });

  it('lets the picker open and controlled props through', () => {
    const { onOpenChange, store } = setup({}, { readOnly: true });

    store.setOpen(true);
    store.setString('#00ff00', { emit: false });
    store.setFormat('rgb', { emit: false });

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(store.getState()).toMatchObject({ color: { g: 255, r: 0 }, format: 'rgb', open: true });
  });

  it('follows the latest props', () => {
    const { onValueChange, propsRef, store } = setup({}, { readOnly: true });

    propsRef.current = { onValueChange };
    store.setHsv({ h: 120 });

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('#00ff00');
  });
});

describe('subscribe', () => {
  it('stops notifying after unsubscribing', () => {
    const { store } = setup();
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    store.setHsv({ h: 120 });
    unsubscribe();
    store.setHsv({ h: 240 });

    expect(listener).toHaveBeenCalledOnce();
  });
});

describe('channels', () => {
  it('describes each format with its labels and ranges', () => {
    const summary = Object.fromEntries(
      Object.entries(colorChannels).map(([format, channels]) => [
        format,
        channels.map((channel) => `${channel.label} ${channel.max} ${channel.placeholder}`),
      ]),
    );

    expect(summary).toEqual({
      hex: [],
      hsb: [
        'Hue degree (0-360) 360 0',
        'Saturation percentage (0-100) 100 0',
        'Brightness percentage (0-100) 100 0',
      ],
      hsl: [
        'Hue degree (0-360) 360 0',
        'Saturation percentage (0-100) 100 0',
        'Lightness percentage (0-100) 100 0',
      ],
      rgb: [
        'Red color component (0-255) 255 0',
        'Green color component (0-255) 255 0',
        'Blue color component (0-255) 255 0',
      ],
    });

    expect(alphaChannel).toMatchObject({
      label: 'Alpha transparency percentage',
      max: 100,
      placeholder: '100',
    });
  });

  it('reads each channel from the state', () => {
    const { store } = setup({ value: 'rgba(51, 102, 153, 0.5)' });

    const read = (format: keyof typeof colorChannels) =>
      colorChannels[format].map((channel) => channel.read(store.getState()));

    expect(read('rgb')).toEqual([51, 102, 153]);
    expect(read('hsl')).toEqual([210, 50, 40]);
    expect(read('hsb')).toEqual([210, 67, 60]);
    expect(alphaChannel.read(store.getState())).toBe(50);
  });

  it('writes an RGB channel', () => {
    const { store } = setup();

    colorChannels.rgb[1]?.write(store, 128);

    expect(store.getState().color).toEqual({ a: 1, b: 0, g: 128, r: 255 });
  });

  it('writes an HSL channel, keeping the alpha', () => {
    const { store } = setup({ value: 'rgba(255, 0, 0, 0.5)' });

    colorChannels.hsl[2]?.write(store, 25);

    expect(store.getState().color).toEqual({ a: 0.5, b: 0, g: 0, r: 128 });
  });

  it('writes an HSB channel, keeping a hue RGB cannot hold', () => {
    const { store } = setup({ value: '#808080' });

    colorChannels.hsb[0]?.write(store, 200);
    colorChannels.hsb[1]?.write(store, 100);

    expect(store.getState().hsv).toEqual({ a: 1, h: 200, s: 100, v: 50 });
  });

  it('writes the alpha as a fraction', () => {
    const { store } = setup();

    alphaChannel.write(store, 25);

    expect(store.getState().color.a).toBe(0.25);
  });
});
