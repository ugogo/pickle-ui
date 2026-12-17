import { cn } from '../../lib/utils';

/**
 * A control on a touch screen: a 44px hit area, as Apple and Google ask, no
 * double-tap zoom delaying the tap, and no label selected by a long press.
 */
const touch = {
  target: cn(
    'touch-manipulation select-none',
    'pointer-coarse:after:absolute pointer-coarse:after:size-full',
    'pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11',
  ),
};

export { touch };
