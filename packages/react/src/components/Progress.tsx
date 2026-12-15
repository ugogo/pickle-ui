import { Progress as ProgressPrimitive } from '@base-ui/react/progress';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const progress = tv({
  slots: {
    base: 'grid w-full gap-2',
    indicator: [
      'bg-primary h-full rounded-full transition-[width] duration-300',
      // Base UI leaves the width unset while `value` is null.
      'data-indeterminate:animate-progress-indeterminate data-indeterminate:w-1/3',
      'rtl:[--progress-dir:-1]',
      'motion-reduce:data-indeterminate:animate-pulse',
      'motion-reduce:data-indeterminate:w-full',
    ],
    label: 'text-sm font-medium',
    track: 'bg-muted h-2 w-full overflow-hidden rounded-full',
    value: 'text-muted-foreground text-end text-sm tabular-nums',
  },
});

const styles = progress();

type ProgressIndicatorProps = React.ComponentProps<typeof ProgressPrimitive.Indicator>;

type ProgressLabelProps = React.ComponentProps<typeof ProgressPrimitive.Label>;
type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root>;
type ProgressTrackProps = React.ComponentProps<typeof ProgressPrimitive.Track>;

type ProgressValueProps = React.ComponentProps<typeof ProgressPrimitive.Value>;

function ProgressIndicator({ className, ...props }: ProgressIndicatorProps) {
  return (
    <ProgressPrimitive.Indicator
      className={cn(styles.indicator(), className)}
      data-slot="progress-indicator"
      {...props}
    />
  );
}

function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <ProgressPrimitive.Label
      className={cn(styles.label(), className)}
      data-slot="progress-label"
      {...props}
    />
  );
}

function ProgressRoot({ children, className, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      className={cn(styles.base(), className)}
      data-slot="progress"
      {...props}
    >
      {children ?? (
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      )}
    </ProgressPrimitive.Root>
  );
}

function ProgressTrack({ children, className, ...props }: ProgressTrackProps) {
  return (
    <ProgressPrimitive.Track
      className={cn(styles.track(), className)}
      data-slot="progress-track"
      {...props}
    >
      {children ?? <ProgressIndicator />}
    </ProgressPrimitive.Track>
  );
}

function ProgressValue({ className, ...props }: ProgressValueProps) {
  return (
    <ProgressPrimitive.Value
      className={cn(styles.value(), className)}
      data-slot="progress-value"
      {...props}
    />
  );
}

/** How much of a task is done. Use `Spinner` when only the wait can be shown. */
const Progress = Object.assign(ProgressRoot, {
  Indicator: ProgressIndicator,
  Label: ProgressLabel,
  Track: ProgressTrack,
  Value: ProgressValue,
});

export { Progress, ProgressIndicator, ProgressLabel, ProgressRoot, ProgressTrack, ProgressValue };
export type {
  ProgressIndicatorProps,
  ProgressLabelProps,
  ProgressProps,
  ProgressTrackProps,
  ProgressValueProps,
};
