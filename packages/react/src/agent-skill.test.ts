import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import * as publicApi from './index';

// The skill sends agents to the README for each component's subpath, parts and
// variants, so the README must list them all and the skill must ship.

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

const api = publicApi as unknown as Record<string, Record<string, unknown> | undefined>;

const partsOf = (value: object = {}) => Object.keys(value).filter((key) => /^[A-Z]/.test(key));

/** The README's table row for an entry: `alert-dialog` documents `AlertDialog`. */
const rowOf = (readme: string, entry: string) =>
  readme.split('\n').find((line) => line.includes(`@pickle-ui/react/${entry}\``)) ?? '';

const exportOf = (entry: string) =>
  entry.replace(/(^|-)(\w)/g, (_, _dash: string, letter: string) => letter.toUpperCase());

const entryNames = readdirSync(join(root, 'src/entries'))
  .filter((file) => file.endsWith('.ts') && !file.endsWith('.test.ts'))
  .map((file) => file.replace(/\.ts$/, ''));

describe('agent skill', () => {
  it('is named after its folder and shipped', () => {
    const skill = read('skills/pickle-ui-react/SKILL.md');
    const { files } = JSON.parse(read('package.json')) as { files: string[] };

    expect(skill).toMatch(/^---\nname: pickle-ui-react\n/);
    expect(files).toContain('skills');
  });

  it('can rely on the README to list every subpath', () => {
    const readme = read('README.md');

    expect(entryNames.filter((name) => !readme.includes(`@pickle-ui/react/${name}\``))).toEqual([]);
  });

  it('lists every part of every component in the README', () => {
    const readme = read('README.md');

    const missing = entryNames.flatMap((entry) =>
      partsOf(api[exportOf(entry)])
        .filter((part) => !rowOf(readme, entry).includes(`\`${part}\``))
        .map((part) => `${exportOf(entry)}.${part}`),
    );

    expect(missing).toEqual([]);
  });

  it('lists every value of the public variants in the README', () => {
    const readme = read('README.md');
    const { badgeVariants, buttonVariants, textVariants } = publicApi;

    const missing = Object.entries({
      badge: badgeVariants,
      button: buttonVariants,
      text: textVariants,
    }).flatMap(([entry, { variants }]) =>
      Object.values(variants as Record<string, object>)
        .flatMap((values) => Object.keys(values))
        .filter((value) => value !== 'true' && !rowOf(readme, entry).includes(`\`${value}\``))
        .map((value) => `${entry}: ${value}`),
    );

    expect(missing).toEqual([]);
  });

  it('only names parts that exist', () => {
    // The upgrade guide names the parts that are gone.
    const [guide] = read('README.md').split('## Upgrading');
    const docs = guide + read('skills/pickle-ui-react/SKILL.md');

    const unknown = [...docs.matchAll(/\b([A-Z]\w*)((?:\.[A-Z]\w*)+)/g)]
      .filter(([, name]) => name in api)
      .filter(([, name, path]) => {
        let value: unknown = api[name];

        for (const part of path.split('.').slice(1)) {
          value = (value as Record<string, unknown> | undefined)?.[part];
        }

        return value === undefined;
      })
      .map(([reference]) => reference);

    expect(unknown).toEqual([]);
  });
});
