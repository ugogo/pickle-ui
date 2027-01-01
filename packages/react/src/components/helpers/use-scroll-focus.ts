import * as React from 'react';

const FOCUSABLE = [
  'a[href]',
  'button:enabled',
  'input:enabled:not([type=hidden])',
  'select:enabled',
  'textarea:enabled',
  'summary',
  '[contenteditable=true]',
  '[tabindex]',
]
  .map((selector) => `${selector}:not([tabindex^='-'])`)
  .join();

/**
 * Lets the keyboard reach a scrolling panel that holds only text: `tabIndex` is 0 while the panel
 * overflows with nothing in it to focus. Chrome and Firefox do this by themselves, Safari doesn't.
 */
function useScrollFocus<T extends HTMLElement>() {
  const [isFocusable, setFocusable] = React.useState(false);

  const ref = React.useCallback((panel: null | T) => {
    // jsdom, which apps test in, has no `ResizeObserver`.
    if (!panel || typeof ResizeObserver === 'undefined') return;

    const update = () =>
      setFocusable(panel.scrollHeight > panel.clientHeight && !panel.querySelector(FOCUSABLE));

    // They first report after the overlay has picked what to focus, so it never picks the panel.
    const resizes = new ResizeObserver(update);
    const mutations = new MutationObserver(update);
    resizes.observe(panel);
    mutations.observe(panel, { characterData: true, childList: true, subtree: true });

    return () => {
      resizes.disconnect();
      mutations.disconnect();
    };
  }, []);

  return { ref, tabIndex: isFocusable ? 0 : undefined };
}

export { useScrollFocus };
