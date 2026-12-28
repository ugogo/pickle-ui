import { tv } from '../tv';

/** What `Popover` adds to `popupStyles`. Both packages extend it: ADR 0002. */
export const popoverStyles = tv({
  slots: {
    content: 'flex w-72 flex-col gap-4 p-4',
    description: 'text-muted-foreground text-sm',
    header: 'flex flex-col gap-1',
    // Repeats the popup's color: a React Native view passes none down.
    title: 'text-popover-foreground font-heading text-base font-medium tracking-tight',
  },
});
