import { type ReactNode } from 'react';

import { flattenChildren } from './flatten-children';

/** Puts text in elements of its own: an ellipsis needs one, and draws none on a flex row. */
export function wrapText(children: ReactNode, className: string, slot: string) {
  const items: ReactNode[] = [];
  let text = '';

  const flush = () => {
    if (!text) return;

    items.push(
      <span className={className} data-slot={slot} key={`text-${items.length}`}>
        {text}
      </span>,
    );

    text = '';
  };

  // `{count} new` comes as several strings, which make one text.
  for (const child of flattenChildren(children)) {
    if (typeof child === 'string' || typeof child === 'number') {
      text += child;
    } else {
      flush();
      items.push(child);
    }
  }

  flush();

  return items;
}
