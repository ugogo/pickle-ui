import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';
import { separatorStyles } from '@pickle-ui/core/styles/separator';
import * as React from 'react';

import { cn } from '../lib/utils';

const styles = separatorStyles();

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
