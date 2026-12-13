import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';
import { textVariants } from '../Text';

/** Shared look for `Dialog`, `AlertDialog` and `Drawer` (and `BottomSheet` through it); not part of the public API. */
const dialog = tv({
  defaultVariants: { size: 'md' },
  slots: {
    backdrop: [
      'fixed inset-0 z-50 bg-black/32 backdrop-blur-sm duration-200',
      'data-open:animate-in data-open:fade-in-0',
      'data-closed:animate-out data-closed:fade-out-0',
    ],
    description: textVariants({ tone: 'muted', variant: 'body' }),
    footer: 'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
    header: 'flex flex-col gap-1.5 text-center sm:text-start',
    popup: [
      'bg-popover text-popover-foreground relative my-auto flex w-full min-w-0 flex-col',
      'gap-4 rounded-2xl border p-6 shadow-lg/5 duration-200 outline-none',
      'not-dark:bg-clip-padding',
      'before:pointer-events-none before:absolute before:inset-0',
      'before:rounded-[calc(var(--radius-2xl)-1px)]',
      'before:shadow-[0_1px_--theme(--color-black/4%)]',
      'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95',
      'data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
      'dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
    ],
    title: [textVariants({ variant: 'h4' }), 'font-heading leading-snug'],
    viewport: 'fixed inset-0 z-50 flex flex-col items-center overflow-y-auto p-4 sm:p-6',
  },
  variants: {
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
