import { tv } from '../tv';

/** Both packages use it: ADR 0002. */
export const cardStyles = tv({
  slots: {
    action: 'flex shrink-0 flex-row',
    base: [
      'border-border bg-card text-card-foreground',
      'flex flex-col gap-4 rounded-2xl border py-6 shadow-xs',
    ],
    // Fills a card stretched by its row, which keeps the footers aligned.
    content: 'grow px-6',
    description: 'text-sm',
    footer: 'flex flex-row items-center px-6',
    header: 'flex flex-row items-start gap-1.5 px-6',
    headerText: 'min-w-0 flex-1 gap-1.5',
    // Repeats the root's color: a React Native view passes none down.
    title: 'text-card-foreground font-heading',
  },
});
