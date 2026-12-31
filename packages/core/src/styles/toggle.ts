import { tv } from '../tv';

/**
 * The layout of a toggle group. A toggle is a `Button` on both platforms: each package adds the
 * pressed fill, which has to win over its own button's states.
 */
export const toggleStyles = tv({
  slots: {
    base: '',
    group: 'flex',
  },
  variants: {
    orientation: {
      horizontal: { group: 'flex-row' },
      vertical: { group: 'flex-col' },
    },
    variant: {
      ghost: { group: 'gap-1' },
      // Its toggles join into one control.
      outline: {},
      secondary: { group: 'gap-1' },
    },
  },
});

/**
 * The props of a toggle that sets none, alone or in a group that sets none. Not the `tv`'s
 * `defaultVariants`: those only pick classes, and `Button` and the touch target need the values.
 */
export const toggleDefaults = { size: 'md', variant: 'outline' } as const;

/** The toggles a form value turns on: one `value` or none (`''`), or an array with `multiple`. */
export function getPressedValues(value: null | string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value;
  }

  return value ? [value] : [];
}
