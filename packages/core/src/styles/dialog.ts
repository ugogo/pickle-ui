import { tv } from '../tv';

/**
 * The look of `Dialog` and `AlertDialog`. Both packages extend it: ADR 0002. The web joins `panel`
 * and `panelContent` on one element.
 */
export const dialogStyles = tv({
  slots: {
    backdrop: 'inset-0 bg-black/32',
    closeButton: 'absolute inset-e-3 top-3',
    footer: 'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
    header: 'flex flex-col gap-1.5',
    // Pulled out and padded back, so the panel doesn't clip the focus outline of a field in it.
    panel: '-mx-6 -my-1',
    panelContent: 'px-6 py-1',
    popup: [
      'border-border bg-popover flex w-full flex-col gap-4',
      'rounded-2xl border p-6 shadow-lg/5',
    ],
    title: 'font-heading leading-snug font-medium',
    viewport: 'inset-0 flex flex-col items-center',
  },
  variants: {
    size: {
      lg: { popup: 'max-w-2xl' },
      md: { popup: 'max-w-lg' },
      sm: { popup: 'max-w-sm' },
    },
  },
});
