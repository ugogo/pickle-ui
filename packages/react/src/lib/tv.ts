import { createTV } from 'tailwind-variants/lite';

import { twMerge } from './utils';

/**
 * `tv` from tailwind-variants, merging like `cn`. Its own merger would drop
 * `text-body` next to a text color.
 */
export const tv = createTV({ twMerge });
