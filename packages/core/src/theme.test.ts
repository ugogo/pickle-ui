import { wcagContrast } from 'culori';
import { describe, expect, it } from 'vitest';

import { createTheme } from './theme';

describe('createTheme', () => {
  it('derives primary tokens for both schemes', () => {
    const theme = createTheme({ primary: '#16a34a' });

    expect(theme.light['--primary']).toMatch(/^oklch\(/);
    expect(theme.dark['--primary']).toMatch(/^oklch\(/);
    expect(theme.light['--primary']).not.toBe(theme.dark['--primary']);
  });

  it('picks a readable foreground for light and dark fills', () => {
    const onDarkFill = createTheme({ primary: '#1e3a8a' });
    const onLightFill = createTheme({ primary: '#fde047' });

    expect(onDarkFill.light['--primary-foreground']).toBe('oklch(1 0 0)');
    expect(onLightFill.light['--primary-foreground']).not.toBe('oklch(1 0 0)');
  });

  it('darkens the light focus ring of a pale brand color to 3:1 on white', () => {
    const contrast = (primary: string) =>
      wcagContrast(createTheme({ primary }).light['--ring'], 'white');

    expect(contrast('#facc15')).toBeGreaterThanOrEqual(3);
    expect(contrast('#ffffff')).toBeGreaterThanOrEqual(3);
  });

  it('lightens the dark focus ring of a dark brand color to 3:1 on a dark popup', () => {
    const contrast = (primaryDark: string) =>
      wcagContrast(createTheme({ primary: '#111827', primaryDark }).dark['--ring'], '#1d1d1d');

    expect(contrast('#111827')).toBeGreaterThanOrEqual(3);
    expect(contrast('#334155')).toBeGreaterThanOrEqual(3);
    expect(contrast('#000000')).toBeGreaterThanOrEqual(3);
  });

  it('uses primaryDark as given and passes fonts through', () => {
    const theme = createTheme({
      fonts: { mono: 'Menlo', sans: 'Inter' },
      primary: 'rebeccapurple',
      primaryDark: 'oklch(0.8 0.1 300)',
    });

    expect(theme.dark['--primary']).toBe('oklch(0.8 0.1 300)');
    expect(theme.light['--font-sans']).toBe('Inter');
    expect(theme.light['--font-mono']).toBe('Menlo');
    expect(theme.light['--font-heading']).toBeUndefined();
  });

  it('rejects colors it cannot parse', () => {
    expect(() => createTheme({ primary: 'not-a-color' })).toThrow(/not a valid CSS color/);
  });
});
