import {
  type ColorFormat,
  colorToString,
  type ColorValue,
  hslToRgb,
  type HSVColorValue,
  hsvToRgb,
  isColorEqual,
  isHsvEqual,
  parseColorString,
  rgbToHsl,
  rgbToHsv,
} from '../../lib/color';

/** One numeric field of a format's input. */
interface ColorChannel {
  label: string;
  max: number;
  placeholder: string;
  read: (state: ColorPickerState) => number;
  write: (store: ColorPickerStore, value: number) => void;
}

interface ColorPickerInitialState {
  format: ColorFormat;
  open: boolean;
  value: string;
}

/** `hsv` always converts to `color`, and keeps what RGB cannot hold: a grey's hue. */
interface ColorPickerState {
  color: ColorValue;
  format: ColorFormat;
  hsv: HSVColorValue;
  open: boolean;
}

interface ColorPickerStore {
  getState: () => ColorPickerState;
  setAlpha: (alpha: number) => void;
  setFormat: (format: ColorFormat, options?: SetOptions) => void;
  setHsv: (hsv: Partial<Omit<HSVColorValue, 'a'>>) => void;
  setHue: (hue: number) => void;
  setOpen: (open: boolean, options?: SetOptions) => void;
  setProps: (props: ColorPickerStoreProps) => void;
  /** Keeps the current alpha. */
  setRgb: (rgb: Omit<ColorValue, 'a'>) => void;
  /** Reads the alpha too. A string that is no color sets black. */
  setString: (value: string, options?: SetOptions) => void;
  subscribe: (listener: () => void) => () => void;
}

/** The root's props a transition reads when it runs. */
interface ColorPickerStoreProps {
  onFormatChange?: (format: ColorFormat) => void;
  onOpenChange?: (open: boolean) => void;
  onValueChange?: (value: string) => void;
  readOnly?: boolean;
}

interface SetOptions {
  /** `false` for a controlled prop: it calls no callback and ignores `readOnly`. */
  emit?: boolean;
}

function createColorPickerStore(
  initial: ColorPickerInitialState,
  initialProps: ColorPickerStoreProps = {},
): ColorPickerStore {
  const listeners = new Set<() => void>();
  let props = initialProps;
  const initialColor = parseColorString(initial.value) ?? { a: 1, b: 0, g: 0, r: 0 };

  let state: ColorPickerState = {
    color: initialColor,
    format: initial.format,
    hsv: rgbToHsv(initialColor),
    open: initial.open,
  };

  function isEdit(options?: SetOptions) {
    return options?.emit !== false;
  }

  function isBlocked(options?: SetOptions) {
    return isEdit(options) && Boolean(props.readOnly);
  }

  function notify() {
    for (const listener of listeners) {
      listener();
    }
  }

  // `onValueChange` only fires for a new color: HSV can move alone, as a grey's hue does.
  function setColor(color: ColorValue, hsv: HSVColorValue, options?: SetOptions) {
    const colorChanged = !isColorEqual(state.color, color);

    if ((!colorChanged && isHsvEqual(state.hsv, hsv)) || isBlocked(options)) return;

    state = { ...state, color, hsv };

    if (colorChanged && isEdit(options)) {
      props.onValueChange?.(colorToString(color, state.format));
    }

    notify();
  }

  // Channels that did not move keep their HSV: RGB would lose a grey's hue and black's saturation.
  function setRgba(color: ColorValue, options?: SetOptions) {
    const { color: current, hsv } = state;
    const moved = color.r !== current.r || color.g !== current.g || color.b !== current.b;

    setColor(color, moved ? rgbToHsv(color, hsv.h) : { ...hsv, a: color.a }, options);
  }

  function setHsv(patch: Partial<Omit<HSVColorValue, 'a'>>) {
    const hsv = { ...state.hsv, ...patch };

    setColor(hsvToRgb(hsv), hsv);
  }

  return {
    getState: () => state,

    setAlpha: (alpha) => {
      setColor({ ...state.color, a: alpha }, { ...state.hsv, a: alpha });
    },

    setFormat: (format, options) => {
      if (state.format === format || isBlocked(options)) return;

      state = { ...state, format };

      if (isEdit(options)) {
        props.onFormatChange?.(format);
      }

      notify();
    },

    setHsv,
    setHue: (hue) => setHsv({ h: hue }),

    // Opening changes no value, so `readOnly` allows it.
    setOpen: (open, options) => {
      if (state.open === open) return;

      state = { ...state, open };

      if (isEdit(options)) {
        props.onOpenChange?.(open);
      }

      notify();
    },

    setProps: (next) => {
      props = next;
    },

    setRgb: ({ b, g, r }) => {
      setRgba({ a: state.color.a, b, g, r });
    },

    setString: (value, options) => {
      // A controlled `value` sends the picker's output back, and hex carries no alpha to read.
      if (value === colorToString(state.color, state.format)) return;

      setRgba(parseColorString(value) ?? { a: state.color.a, b: 0, g: 0, r: 0 }, options);
    },

    subscribe: (listener) => {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
}

function hsbChannel(key: 'h' | 's' | 'v', label: string, max: number): ColorChannel {
  return {
    label,
    max,
    placeholder: '0',
    read: (state) => state.hsv[key],
    write: (store, value) => store.setHsv({ [key]: value }),
  };
}

function hslChannel(key: 'h' | 'l' | 's', label: string, max: number): ColorChannel {
  return {
    label,
    max,
    placeholder: '0',
    read: (state) => rgbToHsl(state.color)[key],
    write: (store, value) => {
      store.setRgb(hslToRgb({ ...rgbToHsl(store.getState().color), [key]: value }));
    },
  };
}

function rgbChannel(key: 'b' | 'g' | 'r', label: string): ColorChannel {
  return {
    label,
    max: 255,
    placeholder: '0',
    read: (state) => state.color[key],
    write: (store, value) => store.setRgb({ ...store.getState().color, [key]: value }),
  };
}

const alphaChannel: ColorChannel = {
  label: 'Alpha transparency percentage',
  max: 100,
  placeholder: '100',
  read: (state) => Math.round(state.color.a * 100),
  write: (store, value) => store.setAlpha(value / 100),
};

/* eslint-disable perfectionist/sort-objects -- channels read best in the order their format names them. */

/** The numeric fields of each format, before alpha. Hex has one text field instead. */
const colorChannels: Record<ColorFormat, readonly ColorChannel[]> = {
  hex: [],
  rgb: [
    rgbChannel('r', 'Red color component (0-255)'),
    rgbChannel('g', 'Green color component (0-255)'),
    rgbChannel('b', 'Blue color component (0-255)'),
  ],
  hsl: [
    hslChannel('h', 'Hue degree (0-360)', 360),
    hslChannel('s', 'Saturation percentage (0-100)', 100),
    hslChannel('l', 'Lightness percentage (0-100)', 100),
  ],
  hsb: [
    hsbChannel('h', 'Hue degree (0-360)', 360),
    hsbChannel('s', 'Saturation percentage (0-100)', 100),
    hsbChannel('v', 'Brightness percentage (0-100)', 100),
  ],
};

/* eslint-enable perfectionist/sort-objects */

export { alphaChannel, colorChannels, createColorPickerStore };
export type { ColorChannel, ColorPickerState, ColorPickerStore, ColorPickerStoreProps };
