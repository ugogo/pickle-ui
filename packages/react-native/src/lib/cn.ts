import { twMerge } from '@pickle-ui/core/tv';
import { type ClassNameValue } from 'tailwind-merge';

/** Joins class names; later classes win, like `@pickle-ui/react/cn`. */
export function cn(...classes: ClassNameValue[]) {
  return twMerge(classes);
}
