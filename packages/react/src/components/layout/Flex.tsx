import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { layout } from '../helpers/layout';

const flex = tv({
  base: 'flex',
  extend: layout,
  variants: {
    direction: {
      column: 'flex-col',
      'column-reverse': 'flex-col-reverse',
      row: 'flex-row',
      'row-reverse': 'flex-row-reverse',
    },
    wrap: {
      nowrap: 'flex-nowrap',
      wrap: 'flex-wrap',
      'wrap-reverse': 'flex-wrap-reverse',
    },
  },
});

type FlexProps = Omit<React.ComponentProps<'div'>, keyof VariantProps<typeof flex>> &
  VariantProps<typeof flex> & {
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
      className={cn(flex({ align, direction, gap, gapX, gapY, justify, wrap }), className)}
      data-slot="flex"
      {...props}
    />
  );
}

export { Flex };
export type { FlexProps };
