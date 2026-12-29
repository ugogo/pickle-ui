import { cn } from '../../lib/utils';

// iOS sheet curve, as in coss ui's Drawer. Moves use `transform`, which Base
// UI's inline drag offset replaces, where `translate-*` would add to it.
// Longer than the motion tokens: a sheet crosses its whole height.
const motion = cn('duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none');

/** Shared look for `Drawer` and `BottomSheet`. */
const drawer = {
  /** How far the popup floats from the screen's edges, read through `--inset`. */
  inset: cn('[--inset:--spacing(2)] sm:[--inset:--spacing(4)]'),
  motion,
  /**
   * How the popup steps back under another one: it shrinks and darkens. Unlike `Dialog`, it can't
   * fade: the page would show through. It comes back with a swipe.
   */
  nested: cn(
    '[--drawer-depth:calc(var(--nested-drawers,0)-var(--drawer-swipe-progress,0))]',
    'data-nested-drawer-open:scale-[calc(1-0.05*var(--drawer-depth))]',
    'data-nested-drawer-open:brightness-[calc(1-0.1*var(--drawer-depth))]',
    'data-nested-drawer-swiping:duration-0',
  ),
  /** How the popup follows a drag and settles. */
  swipe: cn(
    'transition-[transform,translate,scale,filter] data-swiping:select-none',
    'data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)]',
    motion,
  ),
};

export { drawer };
