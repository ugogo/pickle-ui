import { separate } from '../helpers/separate';
import { Flex } from './Flex';
import { type XStackProps } from './XStack';

export type YStackProps = XStackProps;

/** A column of items with a gap, and optionally a separator, between them. */
export function YStack({ children, separator, ...props }: YStackProps) {
  return (
    <Flex direction="column" {...props}>
      {separate(children, 'horizontal', separator)}
    </Flex>
  );
}
