/**
 * Shared look for the popups of `Menu`, `Popover`, `Select` and `Combobox`,
 * and for the lists in all but `Popover`; not part of the public API.
 * `Tooltip` shares only the motion.
 */

const popupGroupLabelClassName = 'text-muted-foreground px-2 py-1.5 text-xs font-medium';

/** A row of a list. One with an indicator adds `pr-8` to make room for it. */
const popupItemClassName = [
  'relative flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5',
  'text-sm font-medium outline-none select-none',
  'data-highlighted:bg-accent data-highlighted:text-accent-foreground',
  'data-disabled:pointer-events-none data-disabled:opacity-50',
  '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  "[&_svg:not([class*='size-'])]:size-4",
];

/** The slot at the end of a row that holds its check or dot. */
const popupItemIndicatorClassName =
  'pointer-events-none absolute right-2 flex size-4 items-center justify-center';

const popupMotionClassName = [
  'origin-(--transform-origin) duration-100',
  'data-[side=bottom]:slide-in-from-top-2',
  'data-[side=left]:slide-in-from-right-2',
  'data-[side=right]:slide-in-from-left-2',
  'data-[side=top]:slide-in-from-bottom-2',
  'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95',
  'data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
];

const popupSeparatorClassName = 'bg-border/50 pointer-events-none -mx-1 my-1 h-px';

/** The popup's surface and motion. `z-50` goes on its positioner: on the popup it does nothing. */
const popupSurfaceClassName = [
  'border-border bg-popover text-popover-foreground rounded-lg border shadow-lg',
  popupMotionClassName,
];

export {
  popupGroupLabelClassName,
  popupItemClassName,
  popupItemIndicatorClassName,
  popupMotionClassName,
  popupSeparatorClassName,
  popupSurfaceClassName,
};
