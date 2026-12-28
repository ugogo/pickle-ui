import { IconLoader2 } from '@tabler/icons-react';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const spinner = tv({
  slots: {
    // A turn in 0.6s: Tailwind's default second reads as slow on a small ring.
    base: 'animate-spin [animation-duration:0.6s]',
  },
});

const styles = spinner();

type SpinnerProps = React.ComponentProps<typeof IconLoader2>;

/** Shows that something is loading, announced as "Loading" unless `aria-hidden`. */
function Spinner({ 'aria-hidden': ariaHidden, className, ...props }: SpinnerProps) {
  const decorative = ariaHidden === true || ariaHidden === 'true';

  return (
    <IconLoader2
      aria-hidden={ariaHidden}
      aria-label={decorative ? undefined : 'Loading'}
      className={cn(styles.base(), className)}
      role={decorative ? undefined : 'status'}
      {...props}
    />
  );
}

export { Spinner };
export type { SpinnerProps };
