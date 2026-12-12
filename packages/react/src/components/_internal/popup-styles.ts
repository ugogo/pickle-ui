/**
 * Shared look for the popups of `Menu`, `Popover`, `Select` and `Combobox`,
 * and for the lists in the three that have one; not part of the public API.
 */

const popupGroupLabelClassName = 'text-muted-foreground px-2 py-1.5 text-xs font-medium';

/** A row of a list. An item with an indicator adds `popupItemWithIndicatorClassName`. */
const popupItemClassName = [
  'relative flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5',
  'text-sm font-medium outline-none select-none',
  'data-highlighted:bg-accent data-highlighted:text-accent-foreground',
  'data-disabled:pointer-events-none data-disabled:opacity-50',
  '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  "[&_svg:not([class*='size-'])]:size-4",
];

/** The slot at the end of an item that holds its check or dot. */
const popupItemIndicatorClassName =
  'pointer-events-none absolute right-2 flex size-4 items-center justify-center';

/** Leaves room for the indicator at the end of an item. */
const popupItemWithIndicatorClassName = 'pr-8';

const popupSeparatorClassName = 'bg-border/50 pointer-events-none -mx-1 my-1 h-px';

/** The popup itself: its surface, and how it enters and leaves from its side. */
const popupSurfaceClassName = [
  'border-border bg-popover text-popover-foreground z-50',
  'origin-(--transform-origin) rounded-lg border shadow-lg duration-100',
  'data-[side=bottom]:slide-in-from-top-2',
  'data-[side=left]:slide-in-from-right-2',
  'data-[side=right]:slide-in-from-left-2',
  'data-[side=top]:slide-in-from-bottom-2',
  'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95',
  'data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
];

export {
  popupGroupLabelClassName,
  popupItemClassName,
  popupItemIndicatorClassName,
  popupItemWithIndicatorClassName,
  popupSeparatorClassName,
  popupSurfaceClassName,
};
