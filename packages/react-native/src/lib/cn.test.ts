import { readFileSync } from 'node:fs';

import { cn } from './cn';

describe('cn', () => {
  it('drops falsy values and lets later classes win', () => {
    expect(cn('px-2 text-sm', false, null, undefined, 'px-4')).toBe('text-sm px-4');
  });

  it('takes nested arrays', () => {
    expect(cn('px-2', ['text-sm', false, ['px-4']])).toBe('text-sm px-4');
  });

  it('keeps every size of the type scale next to a text color', () => {
    const typographyCss = readFileSync(require.resolve('@pickle-ui/tokens/typography.css'), 'utf8');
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
});
