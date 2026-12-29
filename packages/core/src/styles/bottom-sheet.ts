import { tv } from '../tv';
import { dialogStyles } from './dialog';

const dialog = dialogStyles();

/**
 * The web extends it in `Drawer`, whose parts its `BottomSheet` renders, and joins `panel` and
 * `panelContent` on one element.
 */
export const bottomSheetStyles = tv({
  slots: {
    // The grab bar at the top of a sheet, sized as iOS draws it.
    bar: 'bg-foreground/25 h-1.25 w-9 rounded-full',
    closeButton: 'absolute inset-e-2.5',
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
    hasCloseButton: {
      true: { header: 'pe-12' },
    },
  },
});
