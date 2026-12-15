import { type RenderSeparator, separate } from '../helpers/separate';
import { Flex, type FlexProps } from './Flex';

type XStackProps = Omit<FlexProps, 'direction'> & {
  /**
   * Renders a separator between each two children: a decorative `Separator`
   * for `true`, or what a function returns, given the separator's index and
   * its orientation. Give a decorative node `aria-hidden`.
   */
  separator?: boolean | RenderSeparator;
};

/** A row of items with a gap, and optionally a separator, between them. */
function XStack({ children, separator, ...props }: XStackProps) {
  return (
    <Flex data-slot="x-stack" direction="row" {...props}>
      {separate(children, 'vertical', separator)}
    </Flex>
  );
}

export { XStack };
export type { XStackProps };
