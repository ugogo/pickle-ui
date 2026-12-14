'use client';

// Not for hooks: the thumbs' `getAriaLabel` is a function, which a Server Component can't pass on.

import type { CSSProperties, Ref } from 'react';

import { Slider as SliderPrimitive } from '@base-ui/react/slider';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';

const slider = tv({
  slots: {
    base: 'data-[orientation=horizontal]:w-full',
    control: [
      'flex touch-none items-center select-none',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
      'data-[orientation=horizontal]:w-full data-[orientation=horizontal]:min-w-44',
      'data-[orientation=horizontal]:py-3',
      'data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44',
      'data-[orientation=vertical]:flex-col data-[orientation=vertical]:justify-center',
      'data-[orientation=vertical]:px-3',
    ],
    indicator: [
      'bg-primary rounded-full select-none',
      'data-[orientation=horizontal]:h-full',
      'data-[orientation=vertical]:w-full',
    ],
    label: 'text-sm font-medium',
    mark: 'flex w-0 flex-col items-center justify-center gap-2',
    markLabel: '',
    marks: [
      'text-muted-foreground mt-3 flex w-full items-center justify-between gap-1 px-2.5',
      'text-xs',
    ],
    markTick: 'bg-muted-foreground/70 h-1 w-px',
    thumb: [
      'border-primary bg-background ring-ring/50 relative block size-4.5 shrink-0',
      'rounded-full border-2 shadow-sm transition-[color,box-shadow] outline-none',
      'select-none',
      'before:absolute before:-inset-2.5 before:content-[""]',
      'hover:ring-5',
      'has-focus-visible:ring-5',
      'data-disabled:pointer-events-none',
      'data-dragging:ring-5',
    ],
    track: [
      'bg-input relative grow rounded-full select-none',
      'data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full',
      'data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5',
    ],
    value: 'text-foreground text-sm tabular-nums',
  },
  variants: {
    showLabel: {
      false: { markLabel: 'opacity-0', markTick: 'h-0.5' },
    },
  },
});

const styles = slider();

type SliderLabelProps = SliderPrimitive.Label.Props & {
  ref?: Ref<HTMLDivElement>;
};

type SliderMarksProps = {
  className?: string;
  labelInterval?: number;
  max?: number;
  min?: number;
  step?: number;
};

type SliderProps = SliderPrimitive.Root.Props & {
  /** Class overrides per part, keyed by the suffix of its `data-slot`. */
  classNames?: Partial<Record<'control' | 'indicator' | 'thumb' | 'track', string>>;
  getAriaLabel?: SliderPrimitive.Thumb.Props['getAriaLabel'];
  getAriaValueText?: SliderPrimitive.Thumb.Props['getAriaValueText'];
  /** Draws the filled track. `false` for a custom track, as in the color picker. Defaults to `true`. */
  indicator?: boolean;
  ref?: Ref<HTMLDivElement>;
  trackStyle?: CSSProperties;
};

type SliderValueProps = SliderPrimitive.Value.Props & {
  ref?: Ref<HTMLOutputElement>;
};

function SliderLabel({ className, ref, ...props }: SliderLabelProps) {
  return (
    <SliderPrimitive.Label
      className={cn(styles.label(), className)}
      data-slot="slider-label"
      ref={ref}
      {...props}
    />
  );
}

function SliderMarks({
  className,
  labelInterval = 1,
  max = 100,
  min = 0,
  step = 1,
}: SliderMarksProps) {
  const tickCount = Math.floor((max - min) / step) + 1;
  const ticks = Array.from({ length: tickCount }, (_, index) => min + index * step);

  return (
    <div aria-hidden className={styles.marks({ className })} role="presentation">
      {ticks.map((tick, index) => {
        const showLabel = index % labelInterval === 0;

        return (
          <span className={styles.mark()} key={tick}>
            <span className={styles.markTick({ showLabel })} />
            <span className={styles.markLabel({ showLabel })}>{tick}</span>
          </span>
        );
      })}
    </div>
  );
}

function SliderRoot({
  'aria-describedby': ariaDescribedBy,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  children,
  className,
  classNames,
  defaultValue,
  getAriaLabel,
  getAriaValueText,
  indicator = true,
  max = 100,
  min = 0,
  ref,
  trackStyle,
  value,
  ...props
}: SliderProps) {
  const resolved = value ?? defaultValue;
  const thumbCount = Array.isArray(resolved) ? resolved.length : 1;
  const getThumbAriaLabel =
    getAriaLabel ??
    (typeof ariaLabel === 'string'
      ? (index: number) =>
          thumbCount > 1
            ? `${ariaLabel} ${index === 0 ? 'minimum' : index === thumbCount - 1 ? 'maximum' : index + 1}`
            : ariaLabel
      : undefined);

  return (
    <SliderPrimitive.Root
      aria-labelledby={ariaLabelledBy}
      className={cn(styles.base(), className)}
      data-slot="slider"
      defaultValue={defaultValue}
      max={max}
      min={min}
      ref={ref}
      thumbAlignment="edge"
      value={value}
      {...props}
    >
      {children}
      <SliderPrimitive.Control
        className={styles.control({ className: classNames?.control })}
        data-slot="slider-control"
      >
        <SliderPrimitive.Track
          className={styles.track({ className: classNames?.track })}
          data-slot="slider-track"
          style={trackStyle}
        >
          {indicator ? (
            <SliderPrimitive.Indicator
              className={styles.indicator({ className: classNames?.indicator })}
              data-slot="slider-indicator"
            />
          ) : null}
          {Array.from({ length: thumbCount }, (_, index) => (
            <SliderPrimitive.Thumb
              aria-describedby={ariaDescribedBy}
              aria-label={getThumbAriaLabel ? undefined : ariaLabel}
              aria-labelledby={ariaLabelledBy}
              className={styles.thumb({ className: classNames?.thumb })}
              data-slot="slider-thumb"
              getAriaLabel={getThumbAriaLabel}
              getAriaValueText={getAriaValueText}
              index={index}
              key={String(index)}
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

function SliderValue({ className, ref, ...props }: SliderValueProps) {
  return (
    <SliderPrimitive.Value
      className={cn(styles.value(), className)}
      data-slot="slider-value"
      ref={ref}
      {...props}
    />
  );
}

const Slider = Object.assign(SliderRoot, {
  Label: SliderLabel,
  Marks: SliderMarks,
  Value: SliderValue,
});

export { Slider, SliderPrimitive };
export type { SliderLabelProps, SliderMarksProps, SliderProps, SliderValueProps };
