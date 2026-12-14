import { cn } from '../../lib/utils';

/** The hit area that brings a control to 44px on a touch screen, as Apple and Google ask. */
const touch = {
  target: cn(
    'pointer-coarse:after:absolute pointer-coarse:after:size-full',
    'pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11',
  ),
};

export { touch };
