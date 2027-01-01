'use client';

import { Slider as SliderPrimitive } from '@base-ui/react/slider';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

/** The ids that name the slider: its `aria-labelledby`, its `Slider.Label` or its field's label. */
export const SliderLabelIdsContext = React.createContext<string | undefined>(undefined);

/** The element of Base UI's root, which knows the ids and hands them to the thumbs. */
export function SliderRangeRoot({
  render,
  ...props
}: React.ComponentProps<'div'> & { render?: React.ReactElement }) {
  const root = useRender({ defaultTagName: 'div', props, render });

  return <SliderLabelIdsContext value={props['aria-labelledby']}>{root}</SliderLabelIdsContext>;
}

/** A thumb named after the slider and its own `end`, where Base UI names both thumbs alike. */
export function SliderRangeThumb({
  end,
  ...props
}: Omit<SliderPrimitive.Thumb.Props, 'children'> & { end: string }) {
  const labelIds = React.use(SliderLabelIdsContext);
  const endId = React.useId();

  return (
    <SliderPrimitive.Thumb {...props} aria-labelledby={labelIds ? `${labelIds} ${endId}` : endId}>
      <span hidden id={endId}>
        {end}
      </span>
    </SliderPrimitive.Thumb>
  );
}
