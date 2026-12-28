import { tv } from '../tv';
import { dialogStyles } from './dialog';

const dialog = dialogStyles();

/**
 * Both packages extend it: ADR 0002. The web does in `Drawer`, whose parts its `BottomSheet`
 * renders, and joins `panel` and `panelContent` on one element.
 */
export const bottomSheetStyles = tv({
  slots: {
    closeButton: 'absolute inset-e-3',
    description: dialog.description(),
    footer: [dialog.footer(), 'border-border bg-muted/72 border-t px-6 py-4'],
    header: [dialog.header(), 'px-6 pb-6'],
    // Pulled into the header's padding and padded back, so the panel doesn't clip the focus
    // outline of a field at its top.
    panel: '-mt-1',
    panelContent: 'px-6 pt-1 pb-6',
    title: dialog.title(),
  },
  variants: {
    // Keeps the title clear of the close button.
    showCloseButton: {
      true: { header: 'pe-12' },
    },
  },
});
