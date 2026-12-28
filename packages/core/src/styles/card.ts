import { tv } from '../tv';

/** Both packages extend it: ADR 0002. */
export const cardStyles = tv({
  slots: {
    action: 'flex flex-row self-start',
    base: 'border-border bg-card flex flex-col gap-4 rounded-2xl border py-6 shadow-xs',
    // Fills a card stretched by its row, which keeps the footers aligned.
    content: 'grow px-6',
    description: 'text-sm',
    footer: 'flex flex-row items-center px-6',
    header: 'gap-1.5 px-6',
    title: 'font-heading',
  },
});
