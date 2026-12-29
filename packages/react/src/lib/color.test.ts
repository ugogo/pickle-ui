import { describe, expect, it } from 'vitest';

import { colorToString, hsvToRgb, parseColorString, rgbToHex, rgbToHsv } from './color';

describe('hex <-> rgb', () => {
  it('serializes rgb back to hex', () => {
    expect(rgbToHex({ a: 1, b: 0, g: 0, r: 255 })).toBe('#ff0000');
  });
});

describe('rgb <-> hsv', () => {
  it('gives the same color back through hsv', () => {
    for (let r = 0; r <= 255; r += 15) {
      for (let g = 0; g <= 255; g += 17) {
        for (let b = 0; b <= 255; b += 5) {
          const color = { a: 0.5, b, g, r };

          expect(hsvToRgb(rgbToHsv(color))).toEqual(color);
        }
      }
    }
  });

  it('reports hue 0 for white (achromatic)', () => {
    expect(rgbToHsv({ a: 1, b: 255, g: 255, r: 255 })).toEqual({
      a: 1,
      h: 0,
      s: 0,
      v: 100,
    });
  });
});

describe('parseColorString', () => {
  it('parses an rgb() string', () => {
    expect(parseColorString('rgb(255, 0, 0)')).toEqual({
      a: 1,
      b: 0,
      g: 0,
      r: 255,
    });
  });

  it('parses an hsb() string (handled by the custom parser)', () => {
    expect(parseColorString('hsb(120, 100%, 100%)')).toEqual({
      a: 1,
      b: 0,
      g: 255,
      r: 0,
    });
  });

  it('reads the alpha of an hsba() string, as a number or a percentage', () => {
    expect(parseColorString('hsba(120, 100%, 100%, 0.4)')?.a).toBe(0.4);
    expect(parseColorString('hsb(120 100% 100% / 40%)')?.a).toBe(0.4);
  });

  it.each([
    ['#3b82f6', 0.4],
    ['hsb(120, 100%, 100%)', 0.4],
    ['#3b82f6ff', 1],
    ['hsba(120, 100%, 100%, 1)', 1],
  ])('gives %s, with a fallback alpha of 0.4, an alpha of %s', (text, alpha) => {
    expect(parseColorString(text, 0.4)?.a).toBe(alpha);
  });

  it('returns null for an unparseable string', () => {
    expect(parseColorString('definitely not a color')).toBeNull();
  });
});

describe('colorToString', () => {
  it.each([
    ['hex', 1, '#3399cc'],
    ['hex', 0.4, '#3399cc66'],
    ['hsl', 1, 'hsl(200, 60%, 50%)'],
    ['hsl', 0.4, 'hsla(200, 60%, 50%, 0.4)'],
    ['hsb', 1, 'hsb(200, 75%, 80%)'],
    ['hsb', 0.4, 'hsba(200, 75%, 80%, 0.4)'],
  ] as const)('writes %s with an alpha of %s', (format, a, expected) => {
    expect(colorToString({ a, h: 200, s: 75, v: 80 }, format)).toBe(expected);
  });

  it('writes hue 0 for a grey that was never given one', () => {
    expect(colorToString(rgbToHsv({ a: 1, b: 136, g: 136, r: 136 }), 'hsl')).toBe(
      'hsl(0, 0%, 53%)',
    );
  });
});

describe('rgbToHsv hue preservation', () => {
  it('uses the fallback hue for an achromatic color', () => {
    expect(rgbToHsv({ a: 1, b: 255, g: 255, r: 255 }, 200)).toEqual({
      a: 1,
      h: 200,
      s: 0,
      v: 100,
    });
  });

  it('ignores the fallback when the color has a real hue', () => {
    expect(rgbToHsv({ a: 1, b: 0, g: 255, r: 0 }, 200)).toEqual({
      a: 1,
      h: 120,
      s: 100,
      v: 100,
    });
  });
});
