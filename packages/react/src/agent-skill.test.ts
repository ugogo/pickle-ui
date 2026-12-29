import { badgeStyles } from '@pickle-ui/core/styles/badge';
import { buttonStyles } from '@pickle-ui/core/styles/button';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import * as publicApi from './index';

// The skill sends agents to its references for each component's subpath, parts and
// variants, so they must list them all and the skill must ship.

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const references = 'skills/pickle-ui-react/references';
const components = () => read(`${references}/components.md`);

const api = publicApi as unknown as Record<string, Record<string, unknown> | undefined>;

const partsOf = (value: object = {}) => Object.keys(value).filter((key) => /^[A-Z]/.test(key));

/** The components table row for an entry: `alert-dialog` documents `AlertDialog`. */
const rowOf = (readme: string, entry: string) =>
  readme.split('\n').find((line) => line.includes(`@pickle-ui/react/${entry}\``)) ?? '';

const exportOf = (entry: string) =>
  entry.replace(/(^|-)(\w)/g, (_, _dash: string, letter: string) => letter.toUpperCase());

const entryNames = readdirSync(join(root, 'src/entries'))
  .filter((file) => file.endsWith('.ts'))
  .map((file) => file.replace(/\.ts$/, ''));

describe('agent skill', () => {
  it('is named after its folder and shipped', () => {
    const skill = read('skills/pickle-ui-react/SKILL.md');
    const { files } = JSON.parse(read('package.json')) as { files: string[] };

    expect(skill).toMatch(/^---\nname: pickle-ui-react\n/);
    expect(files).toContain('skills');
  });

  it('can rely on the references to list every subpath', () => {
    const readme = components();

    expect(entryNames.filter((name) => !readme.includes(`@pickle-ui/react/${name}\``))).toEqual([]);
  });

  it('lists every part of every component in the references', () => {
    const readme = components();

    const missing = entryNames.flatMap((entry) =>
      partsOf(api[exportOf(entry)])
        .filter((part) => !rowOf(readme, entry).includes(`\`${part}\``))
        .map((part) => `${exportOf(entry)}.${part}`),
    );

    expect(missing).toEqual([]);
  });

  it('lists every value of the public variants in the references', () => {
    const readme = components();
    const { textVariants } = publicApi;

    const missing = Object.entries({
      badge: badgeStyles,
      button: buttonStyles,
      text: textVariants,
    }).flatMap(([entry, { variants }]) =>
      Object.values(variants as Record<string, object>)
        .flatMap((values) => Object.keys(values))
        .filter((value) => value !== 'true' && !rowOf(readme, entry).includes(`\`${value}\``))
        .map((value) => `${entry}: ${value}`),
    );

    expect(missing).toEqual([]);
  });

  it('only names slots that a component renders', () => {
    const theming = read(`${references}/theming.md`);

    const sources = readdirSync(join(root, 'src/components'), { encoding: 'utf8', recursive: true })
      .filter((file) => file.endsWith('.tsx') && !/\.(stories|test)\.tsx$/.test(file))
      .map((file) => read(join('src/components', file)))
      .join('\n');

    const rendered = new Set(
      [...sources.matchAll(/data-slot(?:=|': )["']([\w-]+)["']/g)].map(([, slot]) => slot),
    );

    // Selectors, and the second column of the tables that list slots.
    const named = [
      ...[...theming.matchAll(/slot=["']?([\w-]+)/g)].map(([, slot]) => slot),
      ...[...theming.matchAll(/^\| (?:`className` on|Component) .*\n(?:\|.*\n)+/gm)].flatMap(
        ([table]) =>
          table
            .split('\n')
            .slice(2, -1)
            .flatMap((row) => [...row.split('|')[2].matchAll(/`([\w-]+)`/g)])
            .map(([, slot]) => slot),
      ),
    ];

    expect(named.length).toBeGreaterThan(20);
    expect(named.filter((slot) => !rendered.has(slot))).toEqual([]);
  });

  it('only names parts that exist', () => {
    // The upgrade guide names the parts that are gone.
    const [guide] = read('README.md').split('## Upgrading');
    const docs = [
      guide,
      read('skills/pickle-ui-react/SKILL.md'),
      ...readdirSync(join(root, references)).map((file) => read(`${references}/${file}`)),
    ].join('\n');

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
