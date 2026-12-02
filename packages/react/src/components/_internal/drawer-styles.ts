import { cn } from '../../lib/utils';

/** Shared look for `Drawer` and `BottomSheet`; not part of the public API. */

// iOS sheet curve, as in coss ui's Drawer. Moves use `transform`, which Base
// UI's inline drag offset replaces, where `translate-*` would add to it.
const drawerMotion =
  'duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none';

const drawerBackdropClassName = cn(
  'fixed inset-0 z-50 bg-black/32 opacity-[calc(1-var(--drawer-swipe-progress,0))] backdrop-blur-sm transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0',
  drawerMotion,
);

export { drawerBackdropClassName, drawerMotion };
