import { CheckboxGroup as CheckboxGroupPrimitive } from '@base-ui/react/checkbox-group';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';

const checkboxGroup = tv({
  slots: {
    base: 'group/options grid gap-2',
  },
});

const styles = checkboxGroup();

type CheckboxGroupProps = React.ComponentProps<typeof CheckboxGroupPrimitive>;

/**
 * Checkboxes that share one value, an array of the checked ones' `value`. A `Checkbox` with
 * `parent` checks or clears every value in `allValues`.
 */
function CheckboxGroup({ className, ...props }: CheckboxGroupProps) {
  return (
    <CheckboxGroupPrimitive
      className={cn(styles.base(), className)}
      data-slot="checkbox-group"
      // Base UI names the group after the field's label, which would win over `aria-label`.
      {...(props['aria-label'] && { 'aria-labelledby': undefined })}
      {...props}
    />
  );
}

export { CheckboxGroup };
export type { CheckboxGroupProps };
