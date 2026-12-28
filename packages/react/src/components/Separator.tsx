import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';
import { separatorStyles } from '@pickle-ui/core/styles/separator';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const separator = tv({
  extend: separatorStyles,
  variants: {
    orientation: {
      // Unless `className` sets a height, which `items-*` on the parent then places.
      vertical: { base: 'not-[[class^="h-"]]:not-[[class*="_h-"]]:self-stretch' },
    },
  },
});

const styles = separator();

type SeparatorProps = React.ComponentProps<typeof SeparatorPrimitive>;

/** A line between two groups of content. */
function Separator({ className, orientation = 'horizontal', ...props }: SeparatorProps) {
  return (
    <SeparatorPrimitive
      className={cn(styles.base({ orientation }), className)}
      data-slot="separator"
      orientation={orientation}
      {...props}
    />
  );
}

export { Separator };
export type { SeparatorProps };
