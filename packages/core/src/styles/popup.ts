import { tv } from '../tv';

/**
 * The popups of `Autocomplete`, `Menu` and `Popover`, and the lists in the first two. Each package
 * adds its own classes to it, for its components: ADR 0002. The web joins `item` and `itemLabel`
 * on one element.
 */
export const popupStyles = tv({
  slots: {
    content: 'border-border bg-popover text-popover-foreground rounded-lg border shadow-lg',
    groupLabel: 'text-muted-foreground px-2 py-1.5 text-xs font-medium',
    /** The slot at the end of a row that holds its check or dot. */
    indicator: 'absolute inset-e-2 flex size-4 items-center justify-center',
    // 32px rows on both: the exception to the 44pt target (AGENTS.md, Touch targets).
    item: 'relative flex flex-row items-center gap-2 rounded-sm px-2 py-1.5',
    // Repeats the popup's color: a React Native view passes none down.
    itemLabel: 'text-popover-foreground text-sm font-medium',
    separator: 'bg-border/50 -mx-1 my-1 h-px',
  },
  variants: {
    disabled: {
      false: { item: 'active:bg-accent' },
      true: { item: 'opacity-disabled' },
    },
  },
});
