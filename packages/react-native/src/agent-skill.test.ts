/// <reference types="node" />
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The skill sends agents to the README for the list of exports, so the
// README must name every entry and the skill must ship.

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
      entryNames.filter(
        (name) => !readme.includes(`@pickle-ui/react-native/${name}\``),
      ),
    ).toEqual([]);
  });
});
