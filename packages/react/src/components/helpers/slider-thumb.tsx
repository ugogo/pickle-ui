'use client';

import { Slider as SliderPrimitive } from '@base-ui/react/slider';

type SliderThumbProps = SliderPrimitive.Thumb.Props & {
  /** How many thumbs the slider has: a range names its ends. */
  count: number;
};

/**
 * A thumb named after the slider's `aria-label`. It builds `getAriaLabel` itself: a Server
 * Component can't pass a function on, so `Slider` stays server-safe.
 */
function SliderThumb({ 'aria-label': ariaLabel, count, getAriaLabel, ...props }: SliderThumbProps) {
  const getThumbAriaLabel =
    getAriaLabel ??
    (typeof ariaLabel === 'string'
      ? (index: number) =>
          count > 1
            ? `${ariaLabel} ${index === 0 ? 'minimum' : index === count - 1 ? 'maximum' : index + 1}`
            : ariaLabel
      : undefined);

  return (
    <SliderPrimitive.Thumb
      aria-label={getThumbAriaLabel ? undefined : ariaLabel}
      getAriaLabel={getThumbAriaLabel}
      {...props}
    />
  );
}

export { SliderThumb };
