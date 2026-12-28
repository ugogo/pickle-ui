import { popupStyles } from '@pickle-ui/core/styles/popup';

import { tv } from '../../lib/tv';

const popupVariants = tv({
  extend: popupStyles,
  slots: {
    groupLabel: 'font-sans',
    itemLabel: 'shrink font-sans',
  },
});

/** Shared look for the popups of `Autocomplete`, `Menu` and `Popover`, as `styles/popup.ts` on the web. */
export const popup = popupVariants();
