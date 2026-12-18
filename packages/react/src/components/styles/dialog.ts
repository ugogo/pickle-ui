import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';
import { textVariants } from '../Text';

/** Shared look for `Dialog`, `AlertDialog` and `Drawer` (and `BottomSheet` through it); not part of the public API. */
const dialog = tv({
  defaultVariants: { size: 'md' },
  slots: {
    backdrop: [
      'fixed inset-0 z-50 bg-black/32 backdrop-blur-sm',
      'transition-opacity duration-(--duration-long) ease-out-strong',
      'data-starting-style:opacity-0 data-ending-style:opacity-0',
      'data-ending-style:duration-(--duration-normal)',
      // iOS 26 Safari leaves a gap under a fixed backdrop; coss positions it on the `relative` body.
      'supports-[-webkit-touch-callout:none]:absolute',
    ],
    description: textVariants({ tone: 'muted', variant: 'body' }),
    footer: 'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
    header: 'flex flex-col gap-1.5 text-center sm:text-start',
    panel: '-mx-6 -my-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-1',
    popup: [
      'bg-popover text-popover-foreground relative my-auto flex w-full min-w-0 flex-col',
      'gap-4 rounded-2xl border p-6 shadow-lg/5 outline-none',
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
      'sm:scale-[calc(1-0.1*var(--nested-dialogs,0))]',
      'dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
      // With a `Panel`, the popup fits the viewport and the panel scrolls.
      'has-data-[slot=dialog-panel]:max-h-full',
    ],
    title: [textVariants({ variant: 'h4' }), 'font-heading leading-snug font-medium'],
    viewport: 'fixed inset-0 z-50 flex flex-col items-center overflow-y-auto p-4 sm:p-6',
  },
  variants: {
    // Keeps the title clear of the close button.
    showCloseButton: {
      // Any depth: a `Form` may wrap the header, as in `Drawer` and `BottomSheet`.
      true: { popup: '**:data-[slot=dialog-header]:pe-6' },
    },
    size: {
      lg: { popup: 'max-w-2xl' },
      md: { popup: 'max-w-lg' },
      sm: { popup: 'max-w-sm' },
    },
  },
});

type DialogSize = NonNullable<VariantProps<typeof dialog>['size']>;

export { dialog };
export type { DialogSize };
