import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// The skill sends agents to the README for the list of subpaths, so the
// README must name every entry and the skill must ship.

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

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

    expect(
      entryNames.filter(
        (name) => !readme.includes(`@pickle-ui/react/${name}\``),
      ),
    ).toEqual([]);
  });
});
