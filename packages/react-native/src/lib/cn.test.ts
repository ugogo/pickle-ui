import { readFileSync } from 'node:fs';

import { cn } from './cn';

describe('cn', () => {
  it('drops falsy values and lets later classes win', () => {
    expect(cn('px-2 text-sm', false, null, undefined, 'px-4')).toBe('text-sm px-4');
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
});
