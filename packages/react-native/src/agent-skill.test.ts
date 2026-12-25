import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import * as publicApi from './index';

// The skill sends agents to its references for each export's subpath, parts and
// props, so they must list them and the skill must ship.

const api = publicApi as unknown as Record<string, Record<string, unknown>>;

const root = join(__dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const references = 'skills/pickle-ui-react-native/references';

const entryNames = readdirSync(join(root, 'src/entries'))
  .filter((file) => file.endsWith('.ts'))
  .map((file) => file.replace(/\.ts$/, ''));

describe('agent skill', () => {
  it('is named after its folder and shipped', () => {
    const skill = read('skills/pickle-ui-react-native/SKILL.md');
    const { files } = JSON.parse(read('package.json')) as { files: string[] };

    expect(skill).toMatch(/^---\nname: pickle-ui-react-native\n/);
    expect(files).toContain('skills');
  });

  // Its parts are read from the index, so an entry missing there goes unchecked.
  it('finds every entry in the index', () => {
    const index = read('src/index.ts');

    expect(entryNames.filter((name) => !index.includes(`'./entries/${name}'`))).toEqual([]);
  });

  it('can rely on the references to list every subpath', () => {
    const readme = read(`${references}/components.md`);

    expect(
      entryNames.filter((name) => !readme.includes(`@pickle-ui/react-native/${name}\``)),
    ).toEqual([]);
  });

  it('lists every part of every component in the references', () => {
    const readme = read(`${references}/components.md`);

    const missing = Object.entries(api).flatMap(([name, value]) =>
      Object.keys(value)
        .filter((part) => /^[A-Z]/.test(part) && !readme.includes(`\`${name}.${part}\``))
        .map((part) => `${name}.${part}`),
    );

    expect(missing).toEqual([]);
  });

  it('only names parts that exist', () => {
    const docs = [
      read('README.md'),
      read('skills/pickle-ui-react-native/SKILL.md'),
      ...readdirSync(join(root, references)).map((file) => read(`${references}/${file}`)),
    ].join('\n');

    const unknown = [...docs.matchAll(/\b([A-Z]\w*)\.([A-Z]\w*)/g)]
      .filter(([, name, part]) => name in api && api[name][part] === undefined)
      .map(([reference]) => reference);

    expect(unknown).toEqual([]);
  });
});
