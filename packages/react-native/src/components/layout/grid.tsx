import {
  type LayoutAlign,
  type LayoutGap,
  type LayoutJustify,
  layoutStyles,
} from '@pickle-ui/core/styles/layout';
import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { flattenChildren } from '../helpers/flatten-children';

// React Native has no CSS grid, so `Grid` places its children itself: one row
// of equal `flex-1` cells per grid row, spaced by `gapX`, and the rows stacked
// and spaced by `gapY`. Empty cells keep their width, so every column stays the
// same width. A row is as tall as its content, so an empty one only adds its gap.

type GridFlow = 'column' | 'column-dense' | 'dense' | 'row' | 'row-dense';
type GridPlaceContent = 'baseline' | 'stretch' | LayoutJustify;
type GridTrackCount = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

const grid = tv({
  slots: { base: '', cell: 'flex-1', row: 'flex-row' },
  // Cells are columns: `items-*` places an item across the cell's width and `justify-*` down its
  // height. `placeContent` spreads the rows down the grid, like CSS `align-content`, so only a grid
  // taller than its rows shows the difference; `stretch` grows the rows into that height.
  variants: {
    horizontal: {
      baseline: { cell: 'items-start' },
      center: { cell: 'items-center' },
      end: { cell: 'items-end' },
      start: { cell: 'items-start' },
      stretch: { cell: 'items-stretch' },
    },
    placeContent: {
      around: { base: 'justify-around' },
      baseline: { base: 'justify-start' },
      between: { base: 'justify-between' },
      center: { base: 'justify-center' },
      end: { base: 'justify-end' },
      evenly: { base: 'justify-evenly' },
      start: { base: 'justify-start' },
      stretch: { base: 'justify-start', row: 'grow' },
    },
    vertical: {
      baseline: { cell: 'justify-start' },
      center: { cell: 'justify-center' },
      end: { cell: 'justify-end' },
      start: { cell: 'justify-start' },
      stretch: { cell: 'justify-start' },
    },
  },
});

const styles = grid();

export type GridProps = React.ComponentProps<typeof View> & {
  /**
   * Places each item down its cell, like CSS `align-items`. `stretch` and
   * `baseline` place it at the top: give the item `flex-1` to fill the cell.
   */
  align?: LayoutAlign;
  columns?: GridTrackCount;
  /**
   * Fills rows first (`row`) or columns first (`column`). Items can't span
   * cells on native, so the `dense` flows place them like `row` and `column`.
   */
  flow?: GridFlow;
  gap?: LayoutGap;
  gapX?: LayoutGap;
  gapY?: LayoutGap;
  /** Changes nothing on native: the cells share each row's width. */
  justify?: LayoutJustify;
  /** Distributes the rows, like CSS `align-content`. */
  placeContent?: GridPlaceContent;
  /** Places each item across and down its cell, like CSS `place-items`. `align` wins over it. */
  placeItems?: LayoutAlign;
  /** Each row is as tall as its content, unlike the web's equal rows. */
  rows?: GridTrackCount;
};

/**
 * Lays its children out in equal columns, like the web `Grid`.
 * Items fill their cell's width by default and the cells of a row share its
 * height.
 */
export function Grid({
  align,
  children,
  className,
  columns,
  flow = 'row',
  gap,
  gapX = gap,
  gapY = gap,
  placeContent,
  placeItems,
  rows,
  ...props
}: GridProps) {
  const items = flattenChildren(children);
  const isColumnFlow = flow === 'column' || flow === 'column-dense';
  const rowCount = isColumnFlow
    ? (rows ?? 1)
    : Math.max(rows ?? 0, Math.ceil(items.length / (columns ?? 1)));
  const columnCount = isColumnFlow
    ? Math.max(columns ?? 1, Math.ceil(items.length / rowCount))
    : (columns ?? 1);
  const vertical = align ?? placeItems;

  return (
    <View
      className={cn(styles.base({ placeContent }), layoutStyles({ gapY }), className)}
      {...props}
    >
      {Array.from({ length: rowCount }, (_, row) => (
        <View className={cn(styles.row({ placeContent }), layoutStyles({ gapX }))} key={row}>
          {Array.from({ length: columnCount }, (_, column) => (
            <View className={styles.cell({ horizontal: placeItems, vertical })} key={column}>
              {items[isColumnFlow ? column * rowCount + row : row * columnCount + column]}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}
