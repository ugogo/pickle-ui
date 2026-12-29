import * as React from 'react';

import {
  type ColorFormat,
  colorToString,
  type ColorValue,
  type HSVColorValue,
  hsvToRgb,
  isColorEqual,
  parseColorString,
  rgbToHsv,
} from '../../lib/color';

interface ColorPickerState {
  color: ColorValue;
  format: ColorFormat;
  hsv: HSVColorValue;
  /** Keeps the hue when `color` is a grey, which has none. */
  setColor: (color: ColorValue) => void;
  setFormat: (format: ColorFormat) => void;
  setHsv: (hsv: HSVColorValue) => void;
}

interface ColorPickerStateProps {
  defaultFormat?: ColorFormat;
  defaultValue?: string;
  format?: ColorFormat;
  onFormatChange?: (format: ColorFormat) => void;
  /** Gets the color as text in the current format, with its alpha: `#3b82f6`, `#3b82f680`. */
  onValueChange?: (value: string) => void;
  readOnly?: boolean;
  value?: string;
}

function parseHsv(text: string, fallbackHue?: number) {
  return rgbToHsv(parseColorString(text) ?? { a: 1, b: 0, g: 0, r: 0 }, fallbackHue);
}

/** The color as HSV, which every other notation is computed from, and the ways to edit it. */
function useColorPickerState({
  defaultFormat = 'hex',
  defaultValue = '#000000',
  onFormatChange,
  onValueChange,
  readOnly,
  value,
  ...props
}: ColorPickerStateProps): ColorPickerState {
  const [pickedFormat, setPickedFormat] = React.useState(defaultFormat);
  const [picked, setPicked] = React.useState(() => {
    const text = value ?? defaultValue;

    return { hsv: parseHsv(text), text };
  });

  const format = props.format ?? pickedFormat;
  // Text loses what the picker knows: a grey has no hue, and hex rounds the alpha. So a `value` that is the
  // text of the last pick stands for that pick, and only another one is parsed.
  const hsv =
    value === undefined || value === picked.text ? picked.hsv : parseHsv(value, picked.hsv.h);
  const color = hsvToRgb(hsv);

  function setHsv(nextHsv: HSVColorValue) {
    if (readOnly) return;

    const text = colorToString(nextHsv, format);

    // Some edits change neither the color nor its text, like the hue of a grey in hex.
    if (isColorEqual(color, hsvToRgb(nextHsv)) && text === colorToString(hsv, format)) {
      setPicked({ hsv: nextHsv, text: value ?? picked.text });
      return;
    }

    setPicked({ hsv: nextHsv, text });
    onValueChange?.(text);
  }

  return {
    color,
    format,
    hsv,
    setColor: (nextColor) => setHsv(rgbToHsv(nextColor, hsv.h)),
    setFormat: (nextFormat) => {
      if (nextFormat === format) return;

      setPickedFormat(nextFormat);
      onFormatChange?.(nextFormat);
    },
    setHsv,
  };
}

export { type ColorPickerState, type ColorPickerStateProps, useColorPickerState };
