import { tv } from '../tv';

/** What `Autocomplete` adds to `popupStyles`. Both packages extend it: ADR 0002. */
export const autocompleteStyles = tv({
  slots: {
    clear: 'absolute inset-e-1',
    content: 'flex flex-col overflow-hidden',
    empty: 'px-3 py-6 text-center text-sm',
    input: '',
    inputGroup: 'w-full',
    // The web joins it with its `list`, which scrolls by itself.
    listContent: 'p-1',
    status: 'px-3 py-2 text-sm',
  },
  variants: {
    showClear: {
      true: { input: 'pe-8' },
    },
  },
});
