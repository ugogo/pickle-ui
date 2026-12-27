import type { Theme, ThemeVariables } from '@pickle-ui/core/theme';

/** Serialize a theme as CSS rules for `:root` and `.dark`. */
export function themeToCss(theme: Theme): string {
  return `${rule(':root', theme.light)}\n\n${rule('.dark', theme.dark)}\n`;
}

function rule(selector: string, variables: ThemeVariables) {
  const declarations = Object.entries(variables).map(([name, value]) => `  ${name}: ${value};`);

  return `${selector} {\n${declarations.join('\n')}\n}`;
}
