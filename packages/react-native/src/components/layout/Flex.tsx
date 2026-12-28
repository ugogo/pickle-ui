import { flexStyles } from '@pickle-ui/core/styles/flex';
import { View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

export type FlexProps = React.ComponentProps<typeof View> & VariantProps<typeof flexStyles>;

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
      className={flexStyles({ align, className, direction, gap, gapX, gapY, justify, wrap })}
      {...props}
    />
  );
}
