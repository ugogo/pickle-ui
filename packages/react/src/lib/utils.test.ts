import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

import { cn } from './utils';

const { resolve } = createRequire(import.meta.url);

describe('cn', () => {
  it('keeps every size of the type scale next to a text color', () => {
    const typographyCss = readFileSync(resolve('@pickle-ui/tokens/typography.css'), 'utf8');
    const sizes = [...typographyCss.matchAll(/--text-(\w+(?:-\w+)*):/g)].map(
      ([, name]) => `text-${name}`,
    );

    expect(sizes).toContain('text-body');
    for (const size of sizes) {
      expect(cn(size, 'text-foreground')).toBe(`${size} text-foreground`);
    }
  });
});
