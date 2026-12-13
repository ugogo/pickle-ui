import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const separator = tv({
  base: [
    'bg-border shrink-0',
    'data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full',
    'data-[orientation=vertical]:w-px',
    'data-[orientation=vertical]:not-[[class^="h-"]]:not-[[class*="_h-"]]:self-stretch',
  ],
});

type SeparatorProps = React.ComponentProps<typeof SeparatorPrimitive>;

function Separator({ className, orientation = 'horizontal', ...props }: SeparatorProps) {
  return (
    <SeparatorPrimitive
      className={cn(separator(), className)}
      data-slot="separator"
      orientation={orientation}
      {...props}
    />
  );
}

export { Separator };
export type { SeparatorProps };
