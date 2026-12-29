import { extendTailwindMerge } from 'tailwind-merge';
import { createTV } from 'tailwind-variants/lite';

export const twMerge = extendTailwindMerge({
  extend: {
    // Without it, `opacity-disabled` and a later `opacity-*` would both stay.
    classGroups: { opacity: [{ opacity: ['disabled'] }] },
    // `text-pretty` and `text-balance` let text wrap again.
    conflictingClassGroups: { truncate: ['text-wrap'] },
    theme: {
      // Without them, `text-body` passes for a color and is dropped next to one.
      text: ['body', 'caption', 'code', 'field', 'h1', 'h2', 'h3', 'h4', 'lead', 'small'],
    },
  },
  override: {
    // A font size keeps an earlier `leading-*`, as in Tailwind CSS v4.
    conflictingClassGroups: { 'font-size': [] },
  },
});

/** Merges with `twMerge`: tailwind-variants' own merger drops `text-body` next to a text color. */
export const tv = createTV({ twMerge });
