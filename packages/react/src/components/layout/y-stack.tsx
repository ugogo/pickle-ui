import { separate } from '../helpers/separate';
import { Flex } from './flex';
import { type XStackProps } from './x-stack';

type YStackProps = XStackProps;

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
