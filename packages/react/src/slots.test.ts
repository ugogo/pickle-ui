import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';

// A class can style a part by its `data-slot`, sometimes another component's. Nothing else ties
// the two names together, so renaming a slot would silently drop that style.

const src = dirname(fileURLToPath(import.meta.url));
const sources = readdirSync(join(src, 'components'), { encoding: 'utf8', recursive: true })
  .filter((file) => /\.tsx?$/.test(file) && !/\.(stories|test)\.tsx?$/.test(file))
  .map((file) => join('components', file))
  .concat('base.css')
  .map((file) => readFileSync(join(src, file), 'utf8'))
  .join('\n');

const names = (pattern: RegExp) => [...sources.matchAll(pattern)].map((match) => match[1]);

it('only styles slots that a component renders', () => {
  const rendered = new Set(names(/data-slot(?:=|': )["']([\w-]+)["']/g));
  const styled = new Set(names(/\[(?:data-)?slot=["']?([\w-]+)/g));

  expect(styled.size).toBeGreaterThan(0);
  expect([...styled].filter((slot) => !rendered.has(slot))).toEqual([]);
});
