import * as React from 'react';

import { tv } from '../lib/tv';

const table = tv({
  slots: {
    base: 'w-full caption-bottom border-separate border-spacing-0 text-sm',
    body: '[&_tr:last-child]:border-0',
    caption: 'text-muted-foreground mt-4 text-sm',
    cell: 'p-4 align-middle text-sm whitespace-nowrap',
    container: 'relative w-full overflow-auto',
    footer: 'bg-muted/50 [&>tr]:last:border-b-0 [&>tr:first-child>*]:border-t',
    head: [
      'text-muted-foreground h-10 px-4 text-start align-middle text-xs font-medium',
      'tracking-wide whitespace-nowrap uppercase',
    ],
    header: '[&_tr]:border-b',
    row: [
      // Separated borders don't draw on rows, so cells draw the row's bottom border.
      'border-border border-b transition-none',
      'hover:bg-muted/30',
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
  containerClassName?: string;
  containerProps?: Omit<React.ComponentProps<'div'>, 'children' | 'className'>;
};
type TableRowProps = React.ComponentProps<'tr'>;

function TableBody({ className, ...props }: TableBodyProps) {
  return <tbody className={styles.body({ className })} data-slot="table-body" {...props} />;
}

function TableCaption({ className, ...props }: TableCaptionProps) {
  return <caption className={styles.caption({ className })} data-slot="table-caption" {...props} />;
}

function TableCell({ className, ...props }: TableCellProps) {
  return <td className={styles.cell({ className })} data-slot="table-cell" {...props} />;
}

function TableFooter({ className, ...props }: TableFooterProps) {
  return <tfoot className={styles.footer({ className })} data-slot="table-footer" {...props} />;
}

function TableHead({ className, ...props }: TableHeadProps) {
  return <th className={styles.head({ className })} data-slot="table-head" {...props} />;
}

function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead className={styles.header({ className })} data-slot="table-header" {...props} />;
}

function TableRoot({
  children,
  className,
  containerClassName,
  containerProps,
  ref,
  ...props
}: TableProps) {
  return (
    <div
      className={styles.container({ className: containerClassName })}
      data-slot="table-container"
      {...containerProps}
    >
      <table className={styles.base({ className })} data-slot="table" ref={ref} {...props}>
        {children}
      </table>
    </div>
  );
}

function TableRow({ className, ...props }: TableRowProps) {
  return <tr className={styles.row({ className })} data-slot="table-row" {...props} />;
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

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow };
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
