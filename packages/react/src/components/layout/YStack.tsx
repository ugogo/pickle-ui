import { type RenderSeparator, separate } from '../helpers/separate';
import { Flex, type FlexProps } from './Flex';

type YStackProps = Omit<FlexProps, 'direction'> & {
  /**
   * Renders a separator between each two children: a decorative `Separator`
   * for `true`, or what a function returns, given the separator's index and
   * its orientation. Give a decorative node `aria-hidden`.
   */
  separator?: boolean | RenderSeparator;
};

/** A column of items with a gap, and optionally a separator, between them. */
function YStack({ children, separator, ...props }: YStackProps) {
  return (
    <Flex data-slot="y-stack" direction="column" {...props}>
      {separate(children, 'horizontal', separator)}
    </Flex>
  );
}

export { YStack };
export type { YStackProps };
