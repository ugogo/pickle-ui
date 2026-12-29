import { tv } from '../tv';

/** The look of `Dialog` and `AlertDialog`. The web joins `panel` and `panelContent` on one element. */
export const dialogStyles = tv({
  slots: {
    backdrop: 'inset-0 bg-black/32',
    closeButton: 'absolute inset-e-2.5 top-2.5',
    description: 'text-muted-foreground text-body',
    footer: 'flex flex-row flex-wrap justify-end gap-2',
    header: 'flex flex-col gap-1.5',
    // Pulled out and padded back, so the panel doesn't clip the focus outline of a field in it.
    panel: '-mx-6 -my-1',
    panelContent: 'px-6 py-1',
    popup: [
      'bg-popover text-popover-foreground flex w-full flex-col gap-4',
      // Darker than `border`, which would read as a pale line between the popup and the backdrop.
      'dark:border-border rounded-2xl border border-black/20 p-6 shadow-lg/5',
    ],
    // Repeats the popup's color: a React Native view passes none down.
    title: [
      'text-popover-foreground font-heading text-h4 leading-snug font-medium',
      'tracking-tight',
    ],
    // Base UI's name for the layer that centers the popup, over the `backdrop` that dims the page.
    viewport: 'inset-0 flex flex-col items-center',
  },
  variants: {
    // Keeps the title clear of the close button.
    hasCloseButton: {
      true: { header: 'pe-6' },
    },
    size: {
      lg: { popup: 'max-w-2xl' },
      md: { popup: 'max-w-lg' },
      sm: { popup: 'max-w-sm' },
    },
  },
});
