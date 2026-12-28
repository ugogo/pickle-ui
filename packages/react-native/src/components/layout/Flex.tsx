import { View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { layout } from '../helpers/layout';

const flex = tv({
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

export type FlexProps = React.ComponentProps<typeof View> & VariantProps<typeof flex>;

/**
 * A `View` laid out with flexbox props, like the web `Flex`. It
 * defaults to a row, as on the web, where React Native's `View` stacks its
 * children in a column.
 */
export function Flex({
  align,
  className,
  direction = 'row',
  gap,
  gapX,
  gapY,
  justify,
  wrap,
  ...props
}: FlexProps) {
  return (
    <View
      className={cn(flex({ align, direction, gap, gapX, gapY, justify, wrap }), className)}
      {...props}
    />
  );
}
