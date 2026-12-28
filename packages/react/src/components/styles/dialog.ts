import { dialogStyles } from '@pickle-ui/core/styles/dialog';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';
import { textVariants } from '../Text';

/** Shared look for `Dialog` and `AlertDialog`; not public. */
const dialog = tv({
  extend: dialogStyles,
  slots: {
    backdrop: [
      'fixed z-50 backdrop-blur-sm',
      'transition-opacity duration-(--duration-long) ease-out-strong',
      'data-starting-style:opacity-0 data-ending-style:opacity-0',
      'data-ending-style:duration-(--duration-normal)',
      // iOS 26 Safari leaves a gap under a fixed backdrop; coss positions it on the `relative` body.
      'supports-[-webkit-touch-callout:none]:absolute',
    ],
    description: textVariants({ tone: 'muted', variant: 'body' }),
    header: 'text-center sm:text-start',
    panel: 'min-h-0 overflow-y-auto overscroll-contain',
    popup: [
      'text-popover-foreground relative my-auto min-w-0 outline-none',
      'not-dark:bg-clip-padding',
      'before:pointer-events-none before:absolute before:inset-0',
      'before:rounded-[calc(var(--radius-2xl)-1px)]',
      'before:shadow-[0_1px_--theme(--color-black/4%)]',
      // Transitions, so a dialog closed while it opens turns back from where it is.
      'transition-[opacity,scale] duration-(--duration-long) ease-out-strong',
      'data-starting-style:opacity-0 data-ending-style:opacity-0',
      // Closing is the system answering, so it is quicker than opening.
      'data-ending-style:duration-(--duration-normal)',
      // With reduced motion, a fade only.
      'motion-safe:data-starting-style:scale-enter',
      'motion-safe:data-ending-style:scale-enter',
      // A dialog opened on top of this one takes its place, as in coss.
      'opacity-[calc(1-var(--nested-dialogs,0))]',
      'sm:motion-safe:scale-[calc(1-0.1*var(--nested-dialogs,0))]',
      'dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
      // With a `Panel`, the popup fits the viewport and the panel scrolls.
      'has-data-[slot=dialog-panel]:max-h-full',
    ],
    viewport: 'fixed z-50 overflow-y-auto p-4 sm:p-6',
  },
  variants: {
    // Keeps the title clear of the close button.
    showCloseButton: {
      // Any depth: a `Form` may wrap the header, as in `Drawer` and `BottomSheet`.
      true: { popup: '**:data-[slot=dialog-header]:pe-6' },
    },
  },
});

type DialogSize = NonNullable<VariantProps<typeof dialog>['size']>;

export { dialog };
export type { DialogSize };
