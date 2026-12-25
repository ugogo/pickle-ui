import { describe, expect, it } from 'vitest';

import { hsvToRgb, parseColorString, rgbToHex, rgbToHsv } from './color';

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

  it('returns null for an unparseable string', () => {
    expect(parseColorString('definitely not a color')).toBeNull();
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
