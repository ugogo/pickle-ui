import { tv } from '../tv';

/**
 * Both packages extend it: ADR 0002. The web joins `list` with `listContent` and `tab` with
 * `tabLabel`. React Native sets the `data-*` attributes Base UI does.
 */
export const tabsStyles = tv({
  slots: {
    // Room for the tabs' 44px touch targets, which the scrolling list would clip.
    list: '-my-1.5',
    listContent: 'flex flex-row gap-2 py-1.5',
    panel: 'rounded-lg',
    tab: [
      'bg-muted flex h-8 shrink-0 flex-row items-center justify-center gap-2',
      'rounded-lg px-3',
      'data-active:bg-primary data-disabled:opacity-64',
    ],
    tabLabel: 'text-foreground data-active:text-primary-foreground text-sm font-medium',
  },
});
