import { tv } from '../tv';

/**
 * Both packages extend it: ADR 0002. The web joins each `Label` or `Content` slot with its part on
 * one element.
 */
export const tabsStyles = tv({
  slots: {
    // Pulled into the tab's end padding, so it sits as far from the end as from the top and bottom.
    count: [
      'bg-background/70 -me-1.5 flex h-5 min-w-5 items-center justify-center',
      'rounded-sm px-1.5',
    ],
    countLabel: 'text-muted-foreground text-caption font-medium tracking-tighter tabular-nums',
    // Room for the focus outline and the tabs' 44px touch targets, which the list would clip.
    list: '-mx-1 -my-1.5',
    listContent: 'flex gap-2 px-1 py-1.5',
    panel: 'rounded-lg',
    tab: [
      'bg-muted flex h-8 shrink-0 flex-row items-center justify-center gap-2',
      'rounded-lg px-3',
    ],
    tabLabel: 'text-foreground text-sm font-medium',
  },
  variants: {
    disabled: { true: { tab: 'opacity-disabled' } },
    orientation: {
      horizontal: { listContent: 'flex-row' },
      vertical: { listContent: 'flex-col' },
    },
    // Base UI's `active`, renamed: Tailwind's `active:` is the press.
    selected: {
      // `accent` is `muted` in the default theme, so it would not show.
      false: { tab: 'active:bg-input' },
      true: {
        // Inverted, since the primary fill would hide a muted count.
        count: 'bg-primary-foreground',
        countLabel: 'text-primary',
        // Unlike coss, the tab fills itself: a sliding indicator puts a label on the wrong fill.
        tab: 'bg-primary active:bg-primary/90',
        tabLabel: 'text-primary-foreground',
      },
    },
  },
});
