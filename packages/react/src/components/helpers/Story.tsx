import { type ComponentType, Fragment, type ReactNode, useState } from 'react';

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
  /** Names the matrix when its section holds several. */
  title?: string;
};

type ComponentMatrixRow = {
  description?: string;
  key: string;
  label: string;
};

/** The sections of a `Review`, in the order they come in. */
type SectionTitle = 'Edge cases' | 'Sizes' | 'Variants and states';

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

/**
 * A stand-in for the screen, so a `Review` draws its overlays open and in place.
 * `children` gets the element to pass as the overlay's `portalProps.container`.
 */
function Frame({
  children,
  className,
}: {
  children: (container: HTMLElement) => ReactNode;
  className?: string;
}) {
  const [container, setContainer] = useState<HTMLElement | null>(null);

  return (
    // `transform-gpu` makes the overlays' `fixed` parts fill the frame, not the window.
    <div
      className={cn('relative h-80 w-full transform-gpu overflow-hidden', className)}
      ref={setContainer}
    >
      {container ? children(container) : null}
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
    <div className="bg-background text-foreground min-h-screen font-sans" data-story-review="">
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
  cellWidth = 'minmax(8rem, 1fr)',
  className,
  columns,
  rows,
  title,
}: ComponentMatrixProps) {
  const resolvedCellWidth =
    cellWidth.includes('fr') || cellWidth.includes('minmax(')
      ? cellWidth
      : `minmax(${cellWidth}, 1fr)`;

  return (
    <div>
      {title ? (
        <Text as="h3" className="mb-3" variant="h4">
          {title}
        </Text>
      ) : null}
      <div className={cn('border-border overflow-x-auto rounded-lg border', className)}>
        <div
          className="grid"
          style={{
            gridTemplateColumns: `10rem repeat(${columns.length}, ${resolvedCellWidth})`,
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
                    'border-border bg-background flex min-h-24 min-w-0 items-center',
                    'justify-center p-4',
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
    </div>
  );
}

function Section({ children, title }: { children: ReactNode; title: SectionTitle }) {
  return (
    <section>
      <Text as="h2" className="mb-6" variant="h3">
        {title}
      </Text>
      <div className="space-y-10">{children}</div>
    </section>
  );
}

const Story = Object.assign(Layout, {
  Anatomy,
  Frame,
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
