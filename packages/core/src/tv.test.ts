import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { tv, twMerge } from './tv';

describe('twMerge', () => {
  it('keeps every size of the type scale next to a text color', () => {
    const typographyCss = readFileSync(join(import.meta.dirname, '../typography.css'), 'utf8');
    const sizes = [...typographyCss.matchAll(/--text-(\w+(?:-\w+)*):/g)].map(
      ([, name]) => `text-${name}`,
    );

    expect(sizes).toContain('text-body');
    for (const size of sizes) {
      expect(twMerge(size, 'text-foreground')).toBe(`${size} text-foreground`);
    }
  });

  it('keeps an earlier line height next to a font size, as Tailwind CSS v4 does', () => {
    expect(twMerge('leading-3', 'text-sm')).toBe('leading-3 text-sm');
    expect(twMerge('leading-3', 'text-sm/6')).toBe('text-sm/6');
  });

  it('replaces the disabled opacity with a later one', () => {
    expect(twMerge('disabled:opacity-disabled', 'disabled:opacity-100')).toBe(
      'disabled:opacity-100',
    );
  });

  it('drops a wrapping style before a later truncate', () => {
    expect(twMerge('text-balance', 'truncate')).toBe('truncate');
    expect(twMerge('truncate', 'text-pretty')).toBe('truncate text-pretty');
  });
});

describe('tv', () => {
  it('merges like twMerge, and className wins', () => {
    const styles = tv({ slots: { title: 'text-body text-foreground px-2' } })();

    expect(styles.title({ className: 'px-4' })).toBe('text-body text-foreground px-4');
  });
});
