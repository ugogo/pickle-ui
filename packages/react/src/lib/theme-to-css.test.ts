import { createTheme } from '@pickle-ui/core/theme';
import { describe, expect, it } from 'vitest';

import { themeToCss } from './theme-to-css';

describe('themeToCss', () => {
  it('writes both schemes as CSS rules', () => {
    const css = themeToCss(createTheme({ primary: '#000', radius: '4px' }));

    expect(css).toMatch(/^:root \{\n {2}--radius: 4px;\n/);
    expect(css).toContain('\n.dark {\n');
    expect(css).toContain('--primary-foreground: oklch(1 0 0);');
  });
});
