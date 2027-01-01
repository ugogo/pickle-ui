import { separate } from '../helpers/separate';
import { Flex } from './flex';
import { type XStackProps } from './x-stack';

export type YStackProps = XStackProps;

/** A column of items with a gap, and optionally a separator, between them. */
export function YStack({ children, separator, ...props }: YStackProps) {
  return (
    <Flex direction="column" {...props}>
      {separate(children, 'horizontal', separator)}
    </Flex>
  );
}
