import { Platform } from 'react-native';
import { useCSSVariable } from 'uniwind';

/** The part of the DOM `toRgb` draws with, which the package's types don't include. */
type Canvas = {
  getContext: (type: '2d') => CanvasContext | null;
};

type CanvasContext = {
  fillRect: (x: number, y: number, width: number, height: number) => void;
  fillStyle: string;
  getImageData: (
    x: number,
    y: number,
    width: number,
    height: number,
  ) => { data: ArrayLike<number> };
};

/** The colors every React Native prop reads as they are. */
const PLAIN_COLOR = /^(#|rgb|hsl)/;

/**
 * Reads a token as a color string, for props that take a color instead of a
 * className (navigation options, `Switch`, `placeholderTextColor`).
 * `useColorToken('primary')` returns the value behind `bg-primary`, or
 * `undefined` when the token doesn't exist, so a typo never turns into the
 * color `"undefined"`.
 */
export function useColorToken(name: string): string | undefined {
  const value = useCSSVariable(`--${name}`);

  if (typeof value !== 'string') return undefined;

  return Platform.OS === 'web' && !PLAIN_COLOR.test(value) ? toRgb(value) : value;
}

/**
 * On the web, a token is still the CSS it was written in, and React Native Web drops the colors
 * it can't parse, such as `color-mix()`. A drawn pixel gives the color it stands for.
 */
function toRgb(color: string) {
  const { document } = globalThis as unknown as {
    document?: { createElement: (tag: 'canvas') => Canvas };
  };
  const context = document?.createElement('canvas').getContext('2d');

  if (!context) return color;

  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue, alpha] = Array.from(context.getImageData(0, 0, 1, 1).data);

  return `rgba(${red}, ${green}, ${blue}, ${(alpha ?? 255) / 255})`;
}
