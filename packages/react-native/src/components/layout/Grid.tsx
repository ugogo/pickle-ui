import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import { View } from 'react-native';

import { tv } from '../../lib/tv';
import { layout, type LayoutAlign, type LayoutGap, type LayoutJustify } from '../helpers/layout';

// React Native has no CSS grid, so `Grid` places its children itself: one row
// of equal `flex-1` cells per grid row, spaced by `gapX`, and the rows stacked
// and spaced by `gapY`. Empty cells and rows keep their size, so every column
// stays the same width and `rows` keeps its tracks, as on the web.

type GridFlow = 'column' | 'column-dense' | 'dense' | 'row' | 'row-dense';
type GridPlaceContent = 'baseline' | 'stretch' | LayoutJustify;
type GridTrackCount = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

const grid = tv({
  slots: { base: '', cell: 'flex-1', row: 'flex-row' },
  // Cells are columns: `items-*` places an item across the cell's width and `justify-*` down its
  // height. `distribution` spreads the cells along each row and `placeContent` the rows down the
  // grid, like CSS `justify-content` and `align-content`. Cells share each row's width, so only a
  // grid taller than its rows shows the difference; `stretch` grows the rows into that height.
  variants: {
    distribution: {
      around: { row: 'justify-around' },
      baseline: { row: 'justify-start' },
      between: { row: 'justify-between' },
      center: { row: 'justify-center' },
      end: { row: 'justify-end' },
      evenly: { row: 'justify-evenly' },
      start: { row: 'justify-start' },
      stretch: { row: 'justify-start' },
    },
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
    // A cell can't stretch an item vertically, so `stretch` and `baseline` place it at the top; give
    // the item `flex-1` to fill its cell's height.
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
  /** Distributes the cells along each row, like CSS `justify-content`. */
  justify?: LayoutJustify;
  /** Distributes the rows and the cells, like CSS `place-content`. */
  placeContent?: GridPlaceContent;
  /** Places each item across and down its cell, like CSS `place-items`. */
  placeItems?: LayoutAlign;
  rows?: GridTrackCount;
};

/**
 * Lays its children out in equal columns, like `Grid` in @pickle-ui/react.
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
  justify,
  placeContent,
  placeItems,
  rows,
  ...props
}: GridProps) {
  const items = flattenChildren(children);
  const byColumn = flow === 'column' || flow === 'column-dense';
  const rowCount = byColumn
    ? (rows ?? 1)
    : Math.max(rows ?? 0, Math.ceil(items.length / (columns ?? 1)));
  const columnCount = byColumn
    ? Math.max(columns ?? 1, Math.ceil(items.length / rowCount))
    : (columns ?? 1);
  const vertical = placeItems ?? align;
  const distribution = placeContent ?? justify;

  return (
    <View
      className={styles.base({ className: [layout({ gapY }), className], placeContent })}
      {...props}
    >
      {Array.from({ length: rowCount }, (_, row) => (
        <View
          className={styles.row({ className: layout({ gapX }), distribution, placeContent })}
          key={row}
        >
          {Array.from({ length: columnCount }, (_, column) => (
            <View className={styles.cell({ horizontal: placeItems, vertical })} key={column}>
              {items[byColumn ? column * rowCount + row : row * columnCount + column]}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

/** The grid items, with fragments opened up as on the web. */
function flattenChildren(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap((child) =>
    isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment
      ? flattenChildren(child.props.children)
      : [child],
  );
}
