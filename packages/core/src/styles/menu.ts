import { tv } from '../tv';

/** What `Menu` adds to `popupStyles`. Both packages extend it: ADR 0002. */
export const menuStyles = tv({
  slots: {
    chevron: 'ms-auto',
    content: 'min-w-36 p-1',
    icon: 'size-4',
    item: '',
    itemLabel: '',
    radioDot: 'size-2',
    shortcut: 'ms-auto shrink-0 text-xs font-medium tracking-widest',
  },
  variants: {
    // Makes room for the row's `indicator`.
    checkable: { true: { item: 'pe-8' } },
    variant: {
      default: { icon: 'text-muted-foreground' },
      destructive: {
        item: 'active:bg-destructive/10 dark:active:bg-destructive/20',
        itemLabel: 'text-destructive-subtle-foreground',
      },
    },
  },
});
