/// <reference types="node" />
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import * as publicApi from './index';

// The skill sends agents to the README for each export's subpath, parts and
// props, so the README must list them and the skill must ship.

const api = publicApi as unknown as Record<string, Record<string, unknown> | undefined>;

const root = join(__dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

const entryNames = readdirSync(join(root, 'src/entries'))
  .filter((file) => file.endsWith('.ts') && !file.endsWith('.test.ts'))
  .map((file) => file.replace(/\.ts$/, ''));

describe('agent skill', () => {
  it('is named after its folder and shipped', () => {
    const skill = read('skills/pickle-ui-react-native/SKILL.md');
    const { files } = JSON.parse(read('package.json')) as { files: string[] };

    expect(skill).toMatch(/^---\nname: pickle-ui-react-native\n/);
    expect(files).toContain('skills');
  });

  it('can rely on the README to list every subpath', () => {
    const readme = read('README.md');

    expect(
      entryNames.filter((name) => !readme.includes(`@pickle-ui/react-native/${name}\``)),
    ).toEqual([]);
  });

  it('lists every part of every component in the README', () => {
    const readme = read('README.md');

    const missing = Object.entries(api).flatMap(([name, value]) =>
      Object.keys(value ?? {})
        .filter((part) => /^[A-Z]/.test(part) && !readme.includes(`\`${name}.${part}\``))
        .map((part) => `${name}.${part}`),
    );

    expect(missing).toEqual([]);
  });

  it('only names parts that exist', () => {
    const docs = read('README.md') + read('skills/pickle-ui-react-native/SKILL.md');

    const unknown = [...docs.matchAll(/\b([A-Z]\w*)\.([A-Z]\w*)/g)]
      .filter(([, name, part]) => name in api && api[name]?.[part] === undefined)
      .map(([reference]) => reference);

    expect(unknown).toEqual([]);
  });
});
