import * as React from 'react';

/**
 * The first focus of a dialog: Base UI's choice, unless the popup itself scrolls. It would then
 * open scrolled down to its first button, so the popup takes the focus.
 */
export function usePopupFocus() {
  const ref = React.useRef<HTMLDivElement>(null);

  const initialFocus = React.useCallback(() => {
    const popup = ref.current;

    return popup && popup.scrollHeight > popup.clientHeight ? popup : true;
  }, []);

  return { initialFocus, ref };
}
