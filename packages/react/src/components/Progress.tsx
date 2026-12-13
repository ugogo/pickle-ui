import { Progress as ProgressPrimitive } from '@base-ui/react/progress';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const progress = tv({
  slots: {
    indicator: 'bg-primary h-full rounded-full transition-[width] duration-300',
    label: 'text-sm font-medium',
    root: 'grid w-full gap-2',
    track: 'bg-muted h-2 w-full overflow-hidden rounded-full',
    value: 'text-muted-foreground text-right text-sm tabular-nums',
  },
});

const styles = progress();

type ProgressIndicatorProps = React.ComponentProps<typeof ProgressPrimitive.Indicator> & {
  indicatorClassName?: string;
};

type ProgressLabelProps = React.ComponentProps<typeof ProgressPrimitive.Label>;
type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root>;
type ProgressTrackProps = React.ComponentProps<typeof ProgressPrimitive.Track>;

type ProgressValueProps = React.ComponentProps<typeof ProgressPrimitive.Value>;

function ProgressIndicator({ className, indicatorClassName, ...props }: ProgressIndicatorProps) {
  return (
    <ProgressPrimitive.Indicator
      className={cn(styles.indicator(), className, indicatorClassName)}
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
      className={cn(styles.root(), className)}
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
