/**
 * culori's channels go from 0 to 1. The picker's are 0–255 for RGB, and degrees and percent for
 * HSL and HSV.
 */

/* eslint-disable perfectionist/sort-objects, perfectionist/sort-interfaces, perfectionist/sort-modules, perfectionist/sort-switch-case -- color channels read best in their usual order. */

import { converter, formatHex, formatHex8, type Hsv, parse, type Rgb } from 'culori';

export const colorFormats = ['hex', 'rgb', 'hsl', 'hsb'] as const;

export type ColorFormat = (typeof colorFormats)[number];

export interface ColorValue {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface HSVColorValue {
  h: number;
  s: number;
  v: number;
  a: number;
  /** The saturation in HSL, kept for white and black, which have none. */
  hslS?: number;
}

export interface HSLValue {
  h: number;
  s: number;
  l: number;
}

const toRgb = converter('rgb');
const toHsl = converter('hsl');
const toHsv = converter('hsv');

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function alphaToValue(alpha: number | undefined) {
  return clamp(alpha ?? 1, 0, 1);
}

function parseAlphaValue(value: string | undefined, isPercent?: string) {
  if (!value) return undefined;

  const alpha = Number.parseFloat(value);
  return alphaToValue(isPercent ? alpha / 100 : alpha);
}

function toCuloriRgb(color: ColorValue): Rgb {
  return {
    mode: 'rgb',
    r: color.r / 255,
    g: color.g / 255,
    b: color.b / 255,
    alpha: color.a,
  };
}

function fromCuloriRgb(color: Rgb): ColorValue {
  return {
    r: Math.round(clamp(color.r, 0, 1) * 255),
    g: Math.round(clamp(color.g, 0, 1) * 255),
    b: Math.round(clamp(color.b, 0, 1) * 255),
    a: alphaToValue(color.alpha),
  };
}

/** culori does not parse the `hsb()`/`hsba()` notation, so handle it ourselves. */
function parseHsbString(value: string): Hsv | null {
  const numberPattern = String.raw`([+-]?(?:\d+\.?\d*|\.\d+))`;
  const hsbMatch = new RegExp(
    String.raw`^hsba?\(\s*${numberPattern}(?:deg)?(?:\s*,\s*|\s+)${numberPattern}%(?:\s*,\s*|\s+)${numberPattern}%(?:\s*(?:,|\/)\s*${numberPattern}(%)?)?\s*\)$`,
    'i',
  ).exec(value);

  if (!hsbMatch) return null;

  return {
    mode: 'hsv',
    h: Number.parseFloat(hsbMatch[1]),
    s: clamp(Number.parseFloat(hsbMatch[2]) / 100, 0, 1),
    v: clamp(Number.parseFloat(hsbMatch[3]) / 100, 0, 1),
    alpha: parseAlphaValue(hsbMatch[4], hsbMatch[5]),
  };
}

export function isColorEqual(a: ColorValue, b: ColorValue) {
  return a.r === b.r && a.g === b.g && a.b === b.b && a.a === b.a;
}

export function rgbToHex(color: ColorValue): string {
  return formatHex(toCuloriRgb(color));
}

/** The hex, with the alpha of a color that is not opaque. */
export function rgbToHex8(color: ColorValue): string {
  return color.a < 1 ? formatHex8(toCuloriRgb(color)) : rgbToHex(color);
}

/** Not rounded, so that `hsvToRgb` gives the same color back. */
export function rgbToHsv(color: ColorValue, fallbackHue = 0): HSVColorValue {
  const hsv = toHsv(toCuloriRgb(color));

  return {
    h: hsv.h ?? fallbackHue,
    s: hsv.s * 100,
    v: hsv.v * 100,
    a: alphaToValue(hsv.alpha),
  };
}

export function hsvToRgb(hsv: HSVColorValue): ColorValue {
  return fromCuloriRgb(
    toRgb({
      mode: 'hsv',
      h: hsv.h,
      s: hsv.s / 100,
      v: hsv.v / 100,
      alpha: hsv.a,
    }),
  );
}

/** Takes the hue as it is: going through RGB drops the hue of a grey, and can move any by 1. */
export function hsvToHsl(hsv: HSVColorValue): HSLValue {
  const hsl = toHsl({ mode: 'hsv', h: hsv.h, s: hsv.s / 100, v: hsv.v / 100 });
  const hasSaturation = hsl.l > 0 && hsl.l < 1;

  return {
    h: Math.round(hsv.h),
    s: Math.round(hasSaturation ? hsl.s * 100 : (hsv.hslS ?? 0)),
    l: Math.round(hsl.l * 100),
  };
}

export function hslToHsv(hsl: HSLValue, alpha: number): HSVColorValue {
  const hsv = toHsv({ mode: 'hsl', h: hsl.h, s: hsl.s / 100, l: hsl.l / 100 });

  return { h: hsl.h, s: hsv.s * 100, v: hsv.v * 100, a: alpha, hslS: hsl.s };
}

/** Takes HSV, so that the `hsl()` and `hsb()` texts match it. */
export function colorToString(hsv: HSVColorValue, format: ColorFormat): string {
  const color = hsvToRgb(hsv);
  const isTranslucent = color.a < 1;

  switch (format) {
    case 'hex':
      return rgbToHex8(color);
    case 'rgb':
      return isTranslucent
        ? `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`
        : `rgb(${color.r}, ${color.g}, ${color.b})`;
    case 'hsl': {
      const hsl = hsvToHsl(hsv);
      return isTranslucent
        ? `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${color.a})`
        : `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
    }
    case 'hsb': {
      const channels = `${Math.round(hsv.h)}, ${Math.round(hsv.s)}%, ${Math.round(hsv.v)}%`;
      return isTranslucent ? `hsba(${channels}, ${color.a})` : `hsb(${channels})`;
    }
    default:
      return rgbToHex8(color);
  }
}

/** A text without an alpha, like `#3b82f6`, takes `fallbackAlpha`. */
export function parseColorString(value: string, fallbackAlpha = 1): ColorValue | null {
  const trimmed = value.trim();
  const color = parseHsbString(trimmed) ?? parse(trimmed);
  const rgb = color ? toRgb(color) : undefined;

  return rgb ? fromCuloriRgb({ ...rgb, alpha: rgb.alpha ?? fallbackAlpha }) : null;
}
