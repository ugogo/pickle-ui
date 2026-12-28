import { tv } from '../tv';

/** What `Autocomplete` adds to `popupStyles`. Both packages extend it: ADR 0002. */
export const autocompleteStyles = tv({
  slots: {
    clear: 'absolute inset-e-1',
    content: 'flex flex-col overflow-hidden',
    empty: 'text-muted-foreground px-3 py-6 text-center text-sm',
    input: '',
    inputGroup: 'relative w-full',
    // The web joins it with its `list`, which scrolls by itself.
    listContent: 'p-1',
    status: 'text-muted-foreground px-3 py-2 text-sm',
  },
  variants: {
    showClear: {
      true: { input: 'pe-8' },
    },
  },
});
