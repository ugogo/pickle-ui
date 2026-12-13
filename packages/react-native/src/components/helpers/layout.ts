import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';

// Same props and spacing scale as the layout helper of @pickle-ui/react. Each
// class is written out in full so Uniwind finds it in the source.
export const layout = tv({
  variants: {
    align: {
      baseline: 'items-baseline',
      center: 'items-center',
      end: 'items-end',
      start: 'items-start',
      stretch: 'items-stretch',
    },
    gap: {
      0: 'gap-0',
      0.5: 'gap-0.5',
      1: 'gap-1',
      1.5: 'gap-1.5',
      2: 'gap-2',
      2.5: 'gap-2.5',
      3: 'gap-3',
      3.5: 'gap-3.5',
      4: 'gap-4',
      5: 'gap-5',
      6: 'gap-6',
      8: 'gap-8',
      10: 'gap-10',
      12: 'gap-12',
      16: 'gap-16',
    },
    gapX: {
      0: 'gap-x-0',
      0.5: 'gap-x-0.5',
      1: 'gap-x-1',
      1.5: 'gap-x-1.5',
      2: 'gap-x-2',
      2.5: 'gap-x-2.5',
      3: 'gap-x-3',
      3.5: 'gap-x-3.5',
      4: 'gap-x-4',
      5: 'gap-x-5',
      6: 'gap-x-6',
      8: 'gap-x-8',
      10: 'gap-x-10',
      12: 'gap-x-12',
      16: 'gap-x-16',
    },
    gapY: {
      0: 'gap-y-0',
      0.5: 'gap-y-0.5',
      1: 'gap-y-1',
      1.5: 'gap-y-1.5',
      2: 'gap-y-2',
      2.5: 'gap-y-2.5',
      3: 'gap-y-3',
      3.5: 'gap-y-3.5',
      4: 'gap-y-4',
      5: 'gap-y-5',
      6: 'gap-y-6',
      8: 'gap-y-8',
      10: 'gap-y-10',
      12: 'gap-y-12',
      16: 'gap-y-16',
    },
    justify: {
      around: 'justify-around',
      between: 'justify-between',
      center: 'justify-center',
      end: 'justify-end',
      evenly: 'justify-evenly',
      start: 'justify-start',
    },
  },
});

export type LayoutAlign = NonNullable<LayoutStyleProps['align']>;
export type LayoutGap = NonNullable<LayoutStyleProps['gap']>;
export type LayoutJustify = NonNullable<LayoutStyleProps['justify']>;
export type LayoutStyleProps = VariantProps<typeof layout>;
