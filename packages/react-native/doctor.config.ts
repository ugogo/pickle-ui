import { defineConfig } from 'react-doctor/api';

export default defineConfig({
  // Build output. React Doctor skips gitignored files except inside a git hook
  // (`GIT_DIR` set), where a leftover Storybook build fails the pre-commit.
  ignore: {
    files: ['dist/**', 'storybook-static/**'],
  },
});
