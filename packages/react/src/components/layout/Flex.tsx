import { flexStyles } from '@pickle-ui/core/styles/flex';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { cn } from '../../lib/utils';

type FlexProps = Omit<React.ComponentProps<'div'>, keyof VariantProps<typeof flexStyles>> &
  VariantProps<typeof flexStyles> & {
    as?: React.ElementType;
  };

/** A flexbox container whose layout comes from props. */
function Flex({
  align,
  as,
  className,
  direction,
  gap,
  gapX,
  gapY,
  justify,
  wrap,
  ...props
}: FlexProps) {
  const Component = as ?? 'div';

  return (
    <Component
      className={cn(flexStyles({ align, direction, gap, gapX, gapY, justify, wrap }), className)}
      data-slot="flex"
      {...props}
    />
  );
}

export { Flex };
export type { FlexProps };
