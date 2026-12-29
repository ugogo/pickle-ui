import { Progress as ProgressPrimitive } from '@base-ui/react/progress';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const progress = tv({
  slots: {
    base: 'grid w-full gap-2',
    indicator: [
      'bg-primary h-full rounded-full',
      // A full bar the track cuts, slid by `--progress`: Base UI's inline width would
      // animate layout, so a `min-width` overrides it.
      'not-data-indeterminate:min-w-full',
      'not-data-indeterminate:translate-x-[calc((var(--progress)-1)*var(--progress-dir,1)*100%)]',
      'transition-[translate] duration-(--duration-long) ease-out-strong',
      'motion-reduce:transition-none',
      // Base UI leaves the width unset while `value` is null.
      'data-indeterminate:animate-progress-indeterminate data-indeterminate:w-1/3',
      'rtl:[--progress-dir:-1]',
      // Still, and in the middle: a full bar would read as done.
      'motion-reduce:data-indeterminate:mx-auto',
      'motion-reduce:data-indeterminate:animate-pulse',
    ],
    label: 'text-sm font-medium',
    // The ring shows where the track ends; a track as dark would hide the edge of a brand color.
    track: 'bg-muted inset-ring-control h-2 w-full overflow-hidden rounded-full inset-ring',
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

function ProgressRoot({
  children,
  className,
  max = 100,
  min = 0,
  style,
  value,
  ...props
}: ProgressProps) {
  const ratio = value === null ? 0 : Math.min(Math.max((value - min) / (max - min), 0), 1);
  const progressStyle = { '--progress': ratio } as React.CSSProperties;

  return (
    <ProgressPrimitive.Root
      className={cn(styles.base(), className)}
      data-slot="progress"
      max={max}
      min={min}
      style={
        typeof style === 'function'
          ? (state) => ({ ...progressStyle, ...style(state) })
          : { ...progressStyle, ...style }
      }
      value={value}
      {...props}
    >
      {children ?? <ProgressTrack />}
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

export { Progress };
export type {
  ProgressIndicatorProps,
  ProgressLabelProps,
  ProgressProps,
  ProgressTrackProps,
  ProgressValueProps,
};
