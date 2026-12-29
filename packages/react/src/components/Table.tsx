import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const table = tv({
  slots: {
    base: 'w-full caption-bottom border-separate border-spacing-0 text-sm',
    // A variable, so only body rows react, and a row's own `hover:bg-*` replaces it.
    body: '[--table-row-hover:var(--muted)] [&_tr:last-child]:border-0',
    // At the start: the table can be wider than the window, and its middle out of sight.
    caption: 'text-muted-foreground mt-4 px-4 text-start text-sm',
    cell: 'p-4 align-middle text-sm whitespace-nowrap',
    container: 'relative w-full overflow-auto',
    footer: 'bg-muted/50 [&>tr]:last:border-b-0 [&>tr:first-child>*]:border-t',
    head: [
      'text-muted-foreground h-10 px-4 text-start align-middle text-xs font-medium',
      'tracking-wide whitespace-nowrap uppercase',
    ],
    row: [
      // Separated borders don't draw on rows, so cells draw the row's bottom border.
      'border-border border-b',
      'hover:bg-(--table-row-hover)',
      '[:where(&>*)]:[border-bottom:inherit]',
    ],
  },
});

const styles = table();

type TableBodyProps = React.ComponentProps<'tbody'>;
type TableCaptionProps = React.ComponentProps<'caption'>;
type TableCellProps = React.ComponentProps<'td'>;
type TableFooterProps = React.ComponentProps<'tfoot'>;
type TableHeaderProps = React.ComponentProps<'thead'>;
type TableHeadProps = React.ComponentProps<'th'>;
type TableProps = React.ComponentProps<'table'> & {
  classNames?: Partial<Record<'container', string>>;
  /**
   * Props for the scrolling area around the table. When the table can be wider than it, let the
   * keyboard scroll it: `{ 'aria-label': 'Deployments', role: 'region', tabIndex: 0 }`.
   */
  containerProps?: Omit<React.ComponentProps<'div'>, 'children' | 'className'>;
};
type TableRowProps = React.ComponentProps<'tr'>;

function TableBody({ className, ...props }: TableBodyProps) {
  return <tbody className={cn(styles.body(), className)} data-slot="table-body" {...props} />;
}

function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption className={cn(styles.caption(), className)} data-slot="table-caption" {...props} />
  );
}

function TableCell({ className, ...props }: TableCellProps) {
  return <td className={cn(styles.cell(), className)} data-slot="table-cell" {...props} />;
}

function TableFooter({ className, ...props }: TableFooterProps) {
  return <tfoot className={cn(styles.footer(), className)} data-slot="table-footer" {...props} />;
}

function TableHead({ className, ...props }: TableHeadProps) {
  return <th className={cn(styles.head(), className)} data-slot="table-head" {...props} />;
}

function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead className={className} data-slot="table-header" {...props} />;
}

function TableRoot({ className, classNames, containerProps, ...props }: TableProps) {
  return (
    <div
      className={cn(styles.container(), classNames?.container)}
      data-slot="table-container"
      {...containerProps}
    >
      <table className={cn(styles.base(), className)} data-slot="table" {...props} />
    </div>
  );
}

function TableRow({ className, ...props }: TableRowProps) {
  return <tr className={cn(styles.row(), className)} data-slot="table-row" {...props} />;
}

/** Rows of data to compare, in an area that scrolls sideways when it is narrow. */
const Table = Object.assign(TableRoot, {
  Body: TableBody,
  Caption: TableCaption,
  Cell: TableCell,
  Footer: TableFooter,
  Head: TableHead,
  Header: TableHeader,
  Row: TableRow,
});

export { Table };
export type {
  TableBodyProps,
  TableCaptionProps,
  TableCellProps,
  TableFooterProps,
  TableHeaderProps,
  TableHeadProps,
  TableProps,
  TableRowProps,
};
