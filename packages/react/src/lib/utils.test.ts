import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

import { cn, cnState } from './utils';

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
});

describe('cnState', () => {
  it('merges the classes a function returns for its state', () => {
    const className = cnState('px-2 text-sm', ({ open }: { open: boolean }) =>
      open ? 'px-4' : undefined,
    );

    expect(className).toBeTypeOf('function');
    expect((className as (state: { open: boolean }) => string)({ open: true })).toBe(
      'text-sm px-4',
    );
    expect((className as (state: { open: boolean }) => string)({ open: false })).toBe(
      'px-2 text-sm',
    );
  });
});
