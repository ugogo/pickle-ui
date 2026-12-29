import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';

// Slots are for apps, to style a part and to debug. An app can replace one with a `data-slot` of
// its own, so no style of ours may depend on it.

const src = dirname(fileURLToPath(import.meta.url));

const files = readdirSync(src, { encoding: 'utf8', recursive: true }).filter(
  (file) => /\.(css|tsx?)$/.test(file) && !/\.(stories|test)\.tsx?$/.test(file),
);

const SLOT_SELECTOR = /\[(?:data-)?slot\b|data-slot:/;

it.each(files)('%s styles nothing by its slot', (file) => {
  const lines = readFileSync(join(src, file), 'utf8').split('\n');

  expect(lines.filter((line) => SLOT_SELECTOR.test(line))).toEqual([]);
});
