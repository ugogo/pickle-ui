import { type ComponentType, Fragment, type ReactNode } from 'react';

import { cn } from '../../lib/utils';
import { Text } from '../Text';

type AnatomyLegendItem = {
  description: ReactNode;
  /** Classes drawing the swatch, matching how the area is drawn on the component. */
  swatchClassName: string;
  title: string;
};

type ComponentMatrixCellProps = {
  column: ComponentMatrixColumn;
  row: ComponentMatrixRow;
};

type ComponentMatrixColumn = {
  description?: string;
  key: string;
  label: string;
};

type ComponentMatrixProps = {
  Cell: ComponentType<ComponentMatrixCellProps>;
  cellClassName?: string;
  cellWidth?: string;
  className?: string;
  columns: ComponentMatrixColumn[];
  rows: ComponentMatrixRow[];
};

type ComponentMatrixRow = {
  description?: string;
  key: string;
  label: string;
};

/** Dashed fill for an enlarged hit area, on the component and in its legend swatch. */
const hitAreaClassName = 'bg-fuchsia-500/15 outline outline-dashed outline-fuchsia-500/50';

/** A component drawn with its invisible parts made visible, then a legend for each part. */
function Anatomy({ children, legend }: { children: ReactNode; legend: AnatomyLegendItem[] }) {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-8">{children}</div>
      <dl className="grid gap-4 sm:grid-cols-2">
        {legend.map((item) => (
          <div className="flex items-start gap-3" key={item.title}>
            <span className={cn('mt-0.5 size-4 shrink-0 rounded-sm', item.swatchClassName)} />
            <div>
              <Text as="dt" className="font-medium">
                {item.title}
              </Text>
              <Text as="dd" className="mt-1" tone="muted" variant="small">
                {item.description}
              </Text>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Layout({
  children,
  className,
  title,
}: {
  children: ReactNode;
  className?: string;
  title: string;
}) {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans">
      <div className={cn('mx-auto px-8 py-12', className)}>
        <header className="mb-12">
          <Text as="h1" variant="h1">
            {title}
          </Text>
        </header>
        <div className="space-y-16">{children}</div>
      </div>
    </div>
  );
}

function Matrix({
  Cell,
  cellClassName,
  cellWidth = 'minmax(12rem, 1fr)',
  className,
  columns,
  rows,
}: ComponentMatrixProps) {
  const resolvedCellWidth =
    cellWidth.includes('fr') || cellWidth.includes('minmax(')
      ? cellWidth
      : `minmax(${cellWidth}, 1fr)`;

  return (
    <div className={cn('border-border overflow-x-auto rounded-lg border', className)}>
      <div
        className="grid min-w-max"
        style={{
          gridTemplateColumns: `12rem repeat(${columns.length}, ${resolvedCellWidth})`,
        }}
      >
        <div className="border-border bg-muted/30 border-r border-b p-4" />
        {columns.map((column, columnIndex) => (
          <div
            className={cn(
              'border-border bg-muted/30 border-b p-4',
              columnIndex < columns.length - 1 && 'border-r',
            )}
            key={column.key}
          >
            <Text as="div" className="font-medium">
              {column.label}
            </Text>
            {column.description ? (
              <Text as="div" className="mt-1" tone="muted" variant="small">
                {column.description}
              </Text>
            ) : null}
          </div>
        ))}

        {rows.map((row, rowIndex) => (
          <Fragment key={row.key}>
            <div
              className={cn(
                'border-border bg-muted/30 border-r p-4',
                rowIndex < rows.length - 1 && 'border-b',
              )}
            >
              <Text as="div" className="font-medium">
                {row.label}
              </Text>
              {row.description ? (
                <Text as="div" className="mt-1 max-w-40" tone="muted" variant="small">
                  {row.description}
                </Text>
              ) : null}
            </div>
            {columns.map((column, columnIndex) => (
              <div
                className={cn(
                  'border-border bg-background flex min-h-24 items-center justify-center p-4',
                  rowIndex < rows.length - 1 && 'border-b',
                  columnIndex < columns.length - 1 && 'border-r',
                  cellClassName,
                )}
                key={`${row.key}-${column.key}`}
              >
                <Cell column={column} row={row} />
              </div>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function Section({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section>
      <Text as="h2" className="mb-6" variant="h3">
        {title}
      </Text>
      {children}
    </section>
  );
}

const Story = Object.assign(Layout, {
  Anatomy,
  Layout,
  Matrix,
  Section,
});

export { hitAreaClassName, Story };
export type {
  AnatomyLegendItem,
  ComponentMatrixCellProps,
  ComponentMatrixColumn,
  ComponentMatrixRow,
};
