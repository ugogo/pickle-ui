import { popupStyles } from '@pickle-ui/core/styles/popup';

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

const shared = popupStyles();

/**
 * Shared look for the popups of `Autocomplete`, `Menu`, `Popover` and `Select`,
 * and for the lists in all but `Popover`; not part of the public API.
 * `Tooltip` shares only the motion.
 */
const popup = {
  groupLabel: shared.groupLabel(),
  /** The slot at the end of a row that holds its check or dot. */
  indicator: cn(shared.indicator(), 'pointer-events-none'),
  /** A row of a list. One with an indicator adds `pe-8` to make room for it. */
  item: cn(
    shared.item(),
    shared.itemLabel(),
    'relative w-full cursor-default outline-none select-none',
    'data-highlighted:bg-accent data-highlighted:text-accent-foreground',
    // Forced colors drop the highlight's fill.
    'forced-colors:data-highlighted:outline-2',
    'forced-colors:data-highlighted:outline-solid',
    'data-disabled:pointer-events-none data-disabled:opacity-50',
  ),
  /** The icons of a row whose component has no `Icon` part. */
  itemIcons: cn(
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    "[&_svg:not([class*='size-'])]:size-4",
  ),
  motion,
  separator: cn(shared.separator(), 'pointer-events-none'),
  /** The popup's surface and motion. `z-50` goes on its positioner: on the popup it does nothing. */
  surface: cn(shared.content(), 'text-popover-foreground', motion),
};

export { popup };
