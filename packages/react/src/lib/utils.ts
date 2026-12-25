import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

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

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** `cn` for a Base UI part, whose `className` can be a function of its state. */
export function cnState<State>(
  base: ClassValue,
  className: ((state: State) => string | undefined) | string | undefined,
) {
  return typeof className === 'function'
    ? (state: State) => cn(base, className(state))
    : cn(base, className);
}
