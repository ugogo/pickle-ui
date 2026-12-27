import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { createTheme } from './theme';

// A variable `createTheme` writes and the tokens don't declare silently changes
// nothing. `theme.test.ts` in `@pickle-ui/react` checks that a utility reads it.

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const nativeCss = readFileSync(join(root, 'native.css'), 'utf8');

const fullTheme = createTheme({
  fonts: { heading: 'Heading', mono: 'Mono', sans: 'Sans' },
  primary: '#16a34a',
  radius: '1rem',
});
const writtenVariables = Object.keys(fullTheme.light);

/** Variables declared in the `@variant <name> { … }` block. */
function themeVariables(name: string) {
  const block = nativeCss.match(new RegExp(`@variant ${name} \\{([^}]*)\\}`))?.[1] ?? '';

  return new Set([...block.matchAll(/^\s*(--[\w-]+):/gm)].map(([, v]) => v));
}

describe('tokens', () => {
  it('declares the same variables in the light and dark themes', () => {
    const light = themeVariables('light');

    expect(light.size).toBeGreaterThan(0);
    expect([...themeVariables('dark')].sort()).toEqual([...light].sort());
  });

  it('declares every color createTheme writes in both themes', () => {
    const colors = writtenVariables.filter((name) =>
      fullTheme.light[name as `--${string}`].startsWith('oklch('),
    );

    expect(colors.length).toBeGreaterThan(0);
    for (const theme of ['light', 'dark']) {
      expect(colors.filter((name) => !themeVariables(theme).has(name))).toEqual([]);
    }
  });

  it('declares every motion variable the components read', () => {
    const motionCss = readFileSync(join(root, 'motion.css'), 'utf8');
    const declared = new Set([...motionCss.matchAll(/^\s*(--[\w-]+):/gm)].map(([, name]) => name));
    const read = ['react', 'react-native'].flatMap((name) => {
      const src = join(root, '..', name, 'src');
      return readdirSync(src, { recursive: true })
        .filter((file) => /\.tsx?$/.test(String(file)))
        .flatMap((file) => [
          ...readFileSync(join(src, String(file)), 'utf8').matchAll(
            /--(?:duration|ease|scale)-[\w-]+/g,
          ),
        ])
        .map(([name]) => name);
    });

    expect(read.length).toBeGreaterThan(0);
    expect(read.filter((name) => !declared.has(name))).toEqual([]);
  });
});
