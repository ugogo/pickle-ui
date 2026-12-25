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

  it('keeps an earlier line height next to a font size, as Tailwind CSS v4 does', () => {
    expect(cn('leading-3', 'text-sm')).toBe('leading-3 text-sm');
    expect(cn('leading-3', 'text-sm/6')).toBe('text-sm/6');
  });

  it('drops a wrapping style before a later truncate', () => {
    expect(cn('text-balance', 'truncate')).toBe('truncate');
    expect(cn('truncate', 'text-pretty')).toBe('truncate text-pretty');
  });

  it('returns a function of the state when a className is one', () => {
    const className = cn('px-2 text-sm', ({ open }: { open: boolean }) =>
      open ? 'px-4' : undefined,
    );

    const resolve = (open: boolean) =>
      typeof className === 'function' ? className({ open }) : className;

    expect(className).toBeTypeOf('function');
    expect(resolve(true)).toBe('text-sm px-4');
    expect(resolve(false)).toBe('px-2 text-sm');
  });
});
