import { type ComponentType, Fragment, type ReactNode, useLayoutEffect, useState } from 'react';

import { cn } from '../../lib/utils';
import { Text } from '../Text';

type AnatomyLegendItem = {
  description: ReactNode;
  /** Classes drawing the swatch, matching how the area is drawn on the component. */
  swatchClassName: string;
  title: string;
};

type ComponentMatrixCellProps<Columns = ComponentMatrixColumn[], Rows = ComponentMatrixRow[]> = {
  column: Columns extends (infer Column)[] ? Column : never;
  row: Rows extends (infer Row)[] ? Row : never;
};

type ComponentMatrixColumn = {
  description?: string;
  key: string;
  label: string;
};

type ComponentMatrixProps<Column, Row> = {
  Cell: ComponentType<{ column: Column; row: Row }>;
  cellClassName?: string;
  cellWidth?: string;
  columns: Column[];
  rows: Row[];
  /** Names the matrix when its section holds several. */
  title?: string;
};

type ComponentMatrixRow = {
  description?: string;
  key: string;
  label: string;
};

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
  useLayoutEffect(spreadViewport, []);

  return (
    <div data-story-review="">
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

function Matrix<Column extends ComponentMatrixColumn, Row extends ComponentMatrixRow>({
  Cell,
  cellClassName,
  cellWidth = '8rem',
  columns,
  rows,
  title,
}: ComponentMatrixProps<Column, Row>) {
  const lastColumn = columns.length - 1;
  const lastRow = rows.length - 1;

  return (
    <div>
      {title ? (
        <Text as="h3" className="mb-3" variant="h4">
          {title}
        </Text>
      ) : null}
      <div className="border-border relative overflow-x-auto rounded-lg border" ref={showWhole}>
        <div
          className="grid"
          style={{
            gridTemplateColumns: `10rem repeat(${columns.length}, minmax(${cellWidth}, 1fr))`,
          }}
        >
          <div className="border-border bg-muted/30 border-r border-b p-4" />
          {columns.map((column, columnIndex) => (
            <div
              className={cn(
                'border-border bg-muted/30 border-b p-4',
                columnIndex < lastColumn && 'border-r',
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
                  rowIndex < lastRow && 'border-b',
                )}
              >
                <Text as="div" className="font-medium">
                  {row.label}
                </Text>
                {row.description ? (
                  <Text as="div" className="mt-1" tone="muted" variant="small">
                    {row.description}
                  </Text>
                ) : null}
              </div>
              {columns.map((column, columnIndex) => (
                <div
                  className={cn(
                    'border-border bg-background flex min-h-24 min-w-0 items-center',
                    'justify-center p-4',
                    rowIndex < lastRow && 'border-b',
                    columnIndex < lastColumn && 'border-r',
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

/** Makes the overlays see the cells the matrix scrolls out of view, which would clip them. */
function showWhole(scroller: HTMLElement | null) {
  if (!scroller) return;

  Object.defineProperty(scroller, 'clientWidth', {
    configurable: true,
    get: () => scroller.scrollWidth,
  });
}

/**
 * Makes the overlays see a window as tall as the page and wide enough for a matrix. They flip or
 * shrink when the real one ends before their frame does, so a `Review` would change with the window.
 */
function spreadViewport() {
  const property = Object.getOwnPropertyDescriptor(window, 'visualViewport');
  const viewport = window.visualViewport;

  if (!property || !viewport) return;

  const value = new Proxy(viewport, {
    get(target, key) {
      if (key === 'height') return document.documentElement.scrollHeight;
      if (key === 'width') return Math.max(target.width, 1200);
      if (key === 'offsetTop') return -window.scrollY;

      const member: unknown = Reflect.get(target, key, target);

      return typeof member === 'function' ? member.bind(target) : member;
    },
  });

  Object.defineProperty(window, 'visualViewport', { configurable: true, value });

  return () => {
    Object.defineProperty(window, 'visualViewport', property);
  };
}

const Story = Object.assign(Layout, {
  Anatomy,
  Frame,
  Layout,
  Matrix,
  Section,
});

export { hitAreaClassName, Story };
export type { ComponentMatrixCellProps, ComponentMatrixColumn, ComponentMatrixRow };
