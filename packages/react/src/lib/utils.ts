import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Teaches tailwind-merge Pickle's theme scales: `text-body`, `text-h1`, … are
 * font sizes, so they must not be mistaken for text colors and dropped next
 * to one. `text-pretty` and `text-balance` let text wrap again, so a later
 * `truncate` drops them, as do `text-ellipsis` and `text-clip`, its group in
 * tailwind-merge. A font size keeps an earlier `leading-*`, as in Tailwind
 * CSS v4.
 */
export const twMerge = extendTailwindMerge({
  extend: {
    conflictingClassGroups: { 'text-overflow': ['text-wrap'] },
    theme: {
      text: ['body', 'code', 'h1', 'h2', 'h3', 'h4', 'lead', 'small'],
    },
  },
  override: {
    conflictingClassGroups: { 'font-size': [] },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
