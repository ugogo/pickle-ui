import { tv } from '../tv';

/**
 * Both packages extend it: ADR 0002. The web joins each `Label` or `Content` slot with its part on
 * one element. React Native sets the `data-*` attributes Base UI does.
 */
export const tabsStyles = tv({
  slots: {
    // Pulled into the tab's end padding, so it sits as far from the end as from the top and bottom.
    count: [
      'bg-background/70 -me-1.5 flex h-5 min-w-5 items-center justify-center',
      'rounded-sm px-1.5',
    ],
    countLabel: 'text-muted-foreground text-caption font-medium tabular-nums',
    // Room for the tabs' 44px touch targets, which the scrolling list would clip.
    list: '-my-1.5',
    listContent: 'flex flex-row gap-2 py-1.5',
    panel: 'rounded-lg',
    tab: [
      'bg-muted flex h-8 shrink-0 flex-row items-center justify-center gap-2',
      'rounded-lg px-3',
      // Unlike coss, the active tab fills itself: a sliding indicator puts a label on the wrong fill.
      'data-active:bg-primary data-disabled:opacity-64',
    ],
    tabLabel: 'text-foreground data-active:text-primary-foreground text-sm font-medium',
  },
});
