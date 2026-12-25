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

/** Base UI's `className`, as a function of the part's state. */
type ClassNameFunction = (state: never) => string | undefined;

type ClassNameResult<Input> = Input extends (state: infer State) => unknown
  ? (state: State) => string
  : string;

/**
 * Joins class names; later classes win. With a function among them, as Base UI's `className` can
 * be, it returns a function of the same state.
 */
export function cn<Inputs extends (ClassNameFunction | ClassValue)[]>(
  ...inputs: Inputs
): ClassNameResult<Inputs[number]>;
export function cn(...inputs: unknown[]) {
  const join = (state?: unknown) =>
    twMerge(clsx(inputs.map((input) => (typeof input === 'function' ? input(state) : input))));

  return inputs.some((input) => typeof input === 'function') ? join : join();
}
