import { cn } from '../../lib/utils';

/** The focus look of the controls that are not text fields. */
const focus = {
  ring: cn(
    'outline-none focus-visible:ring-ring focus-visible:ring-2',
    'focus-visible:ring-offset-background focus-visible:ring-offset-1',
  ),
};

export { focus };
