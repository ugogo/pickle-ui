import * as React from 'react';

import type { ToggleProps } from './Toggle';

/** The look a `Toggle` takes when it sets none: its group's, or these defaults outside one. */
export const ToggleGroupContext = React.createContext<
  Required<Pick<ToggleProps, 'size' | 'variant'>>
>({ size: 'md', variant: 'ghost' });
