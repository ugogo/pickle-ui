import { tv } from '../tv';

/**
 * Both packages extend it: ADR 0002. The web joins each `Label` or `Content` slot with its part on
 * one element, and reads the active tab from the DOM where React Native has an `active` variant.
 */
export const tabsStyles = tv({
  slots: {
    count: 'bg-background/70 h-5 min-w-5 items-center justify-center rounded-sm px-1.5',
    countLabel: 'text-muted-foreground text-caption font-medium tabular-nums',
    list: '',
    listContent: 'gap-2',
    panel: 'rounded-lg',
    tab: 'bg-muted h-8 flex-row items-center justify-center gap-2 rounded-lg px-3',
    tabLabel: 'text-foreground text-sm font-medium',
  },
});
