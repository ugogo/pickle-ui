import { renderHook } from '@testing-library/react-native';
import { Platform } from 'react-native';
import { useCSSVariable } from 'uniwind';

import { useColorToken } from './useColorToken';

jest.mock('uniwind', () => ({ useCSSVariable: jest.fn() }));

const readToken = async (value: string | undefined) => {
  jest.mocked(useCSSVariable).mockReturnValue(value as never);

  return (await renderHook(() => useColorToken('popover'))).result.current;
};

describe('useColorToken', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    Reflect.deleteProperty(globalThis, 'document');
  });

  it('returns the value of a token, and undefined without one', async () => {
    expect(await readToken('#ffffff')).toBe('#ffffff');
    expect(await readToken(undefined)).toBeUndefined();
  });

  it('gives the web a color React Native Web can parse', async () => {
    const context = {
      fillRect: jest.fn(),
      fillStyle: '',
      getImageData: () => ({ data: [27, 27, 28, 255] }),
    };

    jest.replaceProperty(Platform, 'OS', 'web');
    Object.assign(globalThis, {
      document: { createElement: () => ({ getContext: () => context }) },
    });

    expect(await readToken('color-mix(in srgb, #171717 96%, #fff)')).toBe('rgba(27, 27, 28, 1)');
    expect(context.fillStyle).toBe('color-mix(in srgb, #171717 96%, #fff)');
    expect(await readToken('#ffffff')).toBe('#ffffff');
  });
});
