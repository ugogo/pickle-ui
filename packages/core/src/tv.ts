import { extendTailwindMerge } from 'tailwind-merge';
import { createTV } from 'tailwind-variants/lite';

/**
 * Teaches tailwind-merge Pickle's theme scales: `text-body`, `text-h1`, … are
 * font sizes, so they must not be mistaken for text colors and dropped next
 * to one. `text-pretty` and `text-balance` let text wrap again, so a later
 * `truncate` drops them. A font size keeps an earlier `leading-*`, as in
 * Tailwind CSS v4.
 */
export const twMerge = extendTailwindMerge({
  extend: {
    conflictingClassGroups: { truncate: ['text-wrap'] },
    theme: {
      text: ['body', 'caption', 'code', 'h1', 'h2', 'h3', 'h4', 'lead', 'small'],
    },
  },
  override: {
    conflictingClassGroups: { 'font-size': [] },
  },
});

/**
 * `tv` from tailwind-variants, merging like `cn`. Its own merger would drop
 * `text-body` next to a text color.
 */
export const tv = createTV({ twMerge });
