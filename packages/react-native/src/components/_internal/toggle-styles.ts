import { cn } from '../../lib/cn';

/**
 * The label of a checkbox or radio, muted while its control is disabled like
 * the web's; not part of the public API.
 */
export function toggleLabelClassName({ disabled }: { disabled: boolean }) {
  return cn(
    'font-sans text-sm leading-none font-medium',
    disabled ? 'text-muted-foreground' : 'text-foreground',
  );
}
