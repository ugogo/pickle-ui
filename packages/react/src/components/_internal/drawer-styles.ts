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

const drawerHeaderClassName = 'flex flex-col gap-1.5 p-6';

// Pulled 4px into the header's padding and padded back, so the 3px focus
// ring of a field at its top isn't clipped by the scroll container.
const drawerPanelClassName =
  '-mt-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-1 pb-6 first:mt-0 first:pt-6';

export { drawerBackdropClassName, drawerHeaderClassName, drawerMotion, drawerPanelClassName };
