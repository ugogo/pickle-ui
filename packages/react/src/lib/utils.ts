import { twMerge } from '@pickle-ui/core/tv';
import { type ClassValue, clsx } from 'clsx';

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
