import { layoutStyles } from '@pickle-ui/core/styles/layout';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';

// `extend` puts the `align` and `justify` classes after the place-* shorthands, which tailwind-merge
// lets override them, so they keep winning as they do in CSS.
const grid = tv({
  base: 'grid',
  extend: layoutStyles,
  variants: {
    columns: {
      1: 'grid-cols-1',
      2: 'grid-cols-2',
      3: 'grid-cols-3',
      4: 'grid-cols-4',
      5: 'grid-cols-5',
      6: 'grid-cols-6',
      7: 'grid-cols-7',
      8: 'grid-cols-8',
      9: 'grid-cols-9',
      10: 'grid-cols-10',
      11: 'grid-cols-11',
      12: 'grid-cols-12',
    },
    flow: {
      column: 'grid-flow-col',
      'column-dense': 'grid-flow-col-dense',
      dense: 'grid-flow-dense',
      row: 'grid-flow-row',
      'row-dense': 'grid-flow-row-dense',
    },
    placeContent: {
      around: 'place-content-around',
      baseline: 'place-content-baseline',
      between: 'place-content-between',
      center: 'place-content-center',
      end: 'place-content-end',
      evenly: 'place-content-evenly',
      start: 'place-content-start',
      stretch: 'place-content-stretch',
    },
    placeItems: {
      baseline: 'place-items-baseline',
      center: 'place-items-center',
      end: 'place-items-end',
      start: 'place-items-start',
      stretch: 'place-items-stretch',
    },
    rows: {
      1: 'grid-rows-1',
      2: 'grid-rows-2',
      3: 'grid-rows-3',
      4: 'grid-rows-4',
      5: 'grid-rows-5',
      6: 'grid-rows-6',
      7: 'grid-rows-7',
      8: 'grid-rows-8',
      9: 'grid-rows-9',
      10: 'grid-rows-10',
      11: 'grid-rows-11',
      12: 'grid-rows-12',
    },
  },
});

type GridProps = Omit<React.ComponentProps<'div'>, keyof VariantProps<typeof grid>> &
  VariantProps<typeof grid> & {
    as?: React.ElementType;
  };

/** A grid container whose columns and gaps come from props. */
function Grid({
  align,
  as,
  className,
  columns,
  flow,
  gap,
  gapX,
  gapY,
  justify,
  placeContent,
  placeItems,
  rows,
  ...props
}: GridProps) {
  const Component = as ?? 'div';

  return (
    <Component
      className={grid({
        align,
        className,
        columns,
        flow,
        gap,
        gapX,
        gapY,
        justify,
        placeContent,
        placeItems,
        rows,
      })}
      data-slot="grid"
      {...props}
    />
  );
}

export { Grid };
export type { GridProps };
