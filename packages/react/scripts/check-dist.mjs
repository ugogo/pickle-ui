// Imports every published subpath from `dist`, as an app does: the tests only read `src`.
import { readdirSync } from 'node:fs';

const entries = readdirSync(new URL('../src/entries', import.meta.url));

await Promise.all([
  import('@pickle-ui/react'),
  ...entries.map((file) => import(`@pickle-ui/react/${file.replace('.ts', '')}`)),
]);
