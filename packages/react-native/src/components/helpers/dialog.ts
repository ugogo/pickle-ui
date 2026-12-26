import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';

/** Shared look for `Dialog` and `AlertDialog`, as `styles/dialog.ts` on the web. */
export const dialog = tv({
  slots: {
    backdrop: 'absolute inset-0 bg-black/32',
    closeButton: 'absolute inset-e-3 top-3',
    description: 'text-center sm:text-start',
    footer: 'flex-col-reverse gap-2 sm:flex-row sm:justify-end',
    header: 'gap-1.5',
    // Centers the popup over the backdrop: a press on it closes the dialog.
    overlay: [
      'absolute inset-0 items-center justify-center',
      // Clear the notch and home indicator, from the insets the app gives Uniwind.
      'p-safe-offset-4',
      'web:fixed',
      // On the web, Radix wraps the popup in an unstyled `div`: it takes the width the popup fills.
      'web:*:flex web:*:max-h-full web:*:w-full web:*:justify-center',
    ],
    // Padded back by `panelContent`, so a focus ring at an edge isn't clipped by the scroll view.
    panel: '-mx-6 -my-1 shrink grow-0',
    panelContent: 'px-6 py-1',
    popup: [
      'bg-popover border-border w-full max-h-full gap-4 rounded-2xl border p-6',
      'shadow-lg shadow-black/5',
    ],
    title: ['font-heading leading-snug font-medium', 'text-center sm:text-start'],
  },
  variants: {
    // Keeps the title clear of the close button.
    showCloseButton: {
      true: { header: 'pe-6' },
    },
    size: {
      lg: { popup: 'max-w-2xl' },
      md: { popup: 'max-w-lg' },
      sm: { popup: 'max-w-sm' },
    },
  },
});

export type DialogSize = NonNullable<VariantProps<typeof dialog>['size']>;
