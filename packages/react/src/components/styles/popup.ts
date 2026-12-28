import { cn } from '../../lib/utils';

// Transitions, not keyframes, so a popup closed while it opens turns back from where it is.
const motion = cn(
  'origin-(--transform-origin) transition-[opacity,scale]',
  'duration-(--duration-normal)',
  // Closing is the system answering, so it is quicker than opening.
  'ease-out-strong data-ending-style:duration-(--duration-short)',
  'data-instant:duration-0',
  'data-starting-style:opacity-0 data-ending-style:opacity-0',
  // With reduced motion, a fade only.
  'motion-safe:data-starting-style:scale-enter',
  'motion-safe:data-ending-style:scale-enter',
);

/**
 * Shared look for the popups of `Autocomplete`, `Menu`, `Popover` and `Select`,
 * and for the lists in all but `Popover`; not part of the public API.
 * `Tooltip` shares only the motion.
 */
const popup = {
  groupLabel: cn('text-muted-foreground px-2 py-1.5 text-xs font-medium'),
  /** The slot at the end of a row that holds its check or dot. */
  indicator: cn('pointer-events-none absolute inset-e-2 flex size-4 items-center justify-center'),
  /** A row of a list. One with an indicator adds `pe-8` to make room for it. */
  item: cn(
    'relative flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5',
    'text-sm font-medium outline-none select-none',
    'data-highlighted:bg-accent data-highlighted:text-accent-foreground',
    // Forced colors drop the highlight's fill.
    'forced-colors:data-highlighted:outline-2',
    'forced-colors:data-highlighted:outline-solid',
    'data-disabled:pointer-events-none data-disabled:opacity-disabled',
  ),
  /** The icons of a row whose component has no `Icon` part. */
  itemIcons: cn(
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    "[&_svg:not([class*='size-'])]:size-4",
  ),
  motion,
  separator: cn('bg-border/50 pointer-events-none -mx-1 my-1 h-px'),
  /** The popup's surface and motion. `z-50` goes on its positioner: on the popup it does nothing. */
  surface: cn(
    'border-border bg-popover text-popover-foreground rounded-lg border shadow-lg',
    motion,
  ),
};

export { popup };
