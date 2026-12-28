import { dialogStyles } from '@pickle-ui/core/styles/dialog';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';

/** Shared look for `Dialog` and `AlertDialog`, as `styles/dialog.ts` on the web. */
export const dialog = tv({
  extend: dialogStyles,
  slots: {
    backdrop: 'absolute',
    description: 'text-center sm:text-start',
    panel: 'shrink grow-0',
    popup: 'max-h-full',
    // A React Native view passes no alignment down, so each text sets the header's.
    title: 'text-center sm:text-start',
    // Centers the popup over the backdrop: a press on it closes the dialog.
    viewport: [
      'absolute justify-center',
      // Clear the notch and home indicator, from the insets the app gives Uniwind.
      'p-safe-offset-4',
      'web:fixed',
      // On the web, Radix wraps the popup in an unstyled `div`: it takes the width the popup fills.
      'web:*:flex web:*:max-h-full web:*:w-full web:*:justify-center',
    ],
  },
  variants: {
    // Keeps the title clear of the close button.
    showCloseButton: {
      true: { header: 'pe-6' },
    },
  },
});

export type DialogSize = NonNullable<VariantProps<typeof dialog>['size']>;
