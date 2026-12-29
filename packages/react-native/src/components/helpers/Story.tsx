import type { PortalProps } from '@rn-primitives/dialog';

import { type ComponentType, type ReactNode, useLayoutEffect, useState } from 'react';
import { Animated, ScrollView, View } from 'react-native';

import { cn } from '../../lib/cn';
import { Text } from '../Text';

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
  cellWidth?: number;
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

/** A DOM node, which the package's types don't include. */
type Listenable = Record<
  'addEventListener' | 'removeEventListener',
  (type: string, listener: (event: { stopPropagation: () => void }) => void) => void
>;

/** The page Storybook renders in, which the package's types don't include either. */
type Page = {
  document: { documentElement: { scrollHeight: number } };
  scrollY: number;
  visualViewport?: null | object;
};

type SectionTitle = 'Edge cases' | 'Sizes' | 'Variants and states';

/** Where Expo UI's web build draws a sheet, and the page around it. */
type SheetPage = {
  document: {
    querySelector: (selector: string) => null | { inert: boolean };
    querySelectorAll: (selector: string) => Iterable<object>;
  };
};

/**
 * A stand-in for the screen, so a `Review` draws its overlays open and in place.
 * `children` gets the `portalProps` to pass to the overlay's `Content`.
 */
function Frame({
  children,
  className,
}: {
  children: (portalProps: Pick<PortalProps, 'container'>) => ReactNode;
  className?: string;
}) {
  // react-native-web renders a `View` as a DOM element, the container Radix's portal takes.
  const [container, setContainer] = useState<PortalProps['container']>(null);

  return (
    <View
      className={cn('h-80 w-full overflow-hidden', className)}
      ref={setContainer}
      // Makes the overlays' `fixed` parts fill the frame, not the window.
      style={{ transform: [{ translateX: 0 }] }}
    >
      {container ? children({ container }) : null}
    </View>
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
  useLayoutEffect(stopLoops, []);

  return (
    <View className="bg-background min-h-screen" id="story-review" ref={keepScrolling}>
      <View className={cn('mx-auto w-full px-8 py-12', className)}>
        <View className="mb-12">
          <Text variant="h1">{title}</Text>
        </View>
        <View className="gap-16">{children}</View>
      </View>
    </View>
  );
}

/**
 * A `Frame` for `BottomSheet`, which takes no container: Expo UI's web build draws each sheet in an
 * element it appends to the page, and this moves it. `storybook.css` sizes the sheet to the frame.
 */
function SheetFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Frame className={className}>
      {({ container }) => <SheetMover container={container}>{children}</SheetMover>}
    </Frame>
  );
}

function SheetMover({
  children,
  container,
}: {
  children: ReactNode;
  container: PortalProps['container'];
}) {
  // After the effects of the sheets inside, and before those of the next frame.
  useLayoutEffect(() => {
    const { document } = globalThis as unknown as SheetPage;
    const frame = container as unknown as { append: (...nodes: object[]) => void };
    const root = document.querySelector('#storybook-root');
    const sheets = [...document.querySelectorAll('body > [data-expo-ui-bottom-sheet-root]')];

    // React mounts a nested sheet before the one around it, which would cover it.
    frame.append(...sheets.reverse());

    // An open sheet makes the rest of the page inert, the frame included.
    if (root) root.inert = false;
  }, [container]);

  return children;
}

const SCROLL_EVENTS = ['touchmove', 'wheel'];

/**
 * Lets the page scroll on the web, where Radix locks it while a modal dialog is open: a `Review`
 * draws its dialogs open, and `@rn-primitives` can't make them non-modal as the web story does.
 * The lock listens on `document`, so stopping the events here keeps them from it.
 * `storybook.css` lifts the rest of the lock.
 */
function keepScrolling(node: unknown) {
  const element = node as Listenable | null;
  const stop = (event: { stopPropagation: () => void }) => event.stopPropagation();
  for (const type of SCROLL_EVENTS) element?.addEventListener(type, stop);
  return () => {
    for (const type of SCROLL_EVENTS) element?.removeEventListener(type, stop);
  };
}

// Native has no CSS grid: a 10rem column of row labels, then columns that grow from 8rem.
function Matrix<Column extends ComponentMatrixColumn, Row extends ComponentMatrixRow>({
  Cell,
  cellClassName,
  cellWidth = 128,
  columns,
  rows,
  title,
}: ComponentMatrixProps<Column, Row>) {
  const lastColumn = columns.length - 1;
  const lastRow = rows.length - 1;

  return (
    <View>
      {title ? (
        <Text className="mb-3" variant="h4">
          {title}
        </Text>
      ) : null}
      <ScrollView
        className="border-border rounded-lg border"
        contentContainerClassName="w-full"
        horizontal
      >
        <View className="flex-1">
          <View className="flex-row">
            <View className="border-border bg-muted/30 w-40 border-r border-b p-4" />
            {columns.map((column, columnIndex) => (
              <View
                className={cn(
                  'border-border bg-muted/30 flex-1 border-b p-4',
                  columnIndex < lastColumn && 'border-r',
                )}
                key={column.key}
                style={{ minWidth: cellWidth }}
              >
                <Text className="font-medium">{column.label}</Text>
                {column.description ? (
                  <Text className="mt-1" tone="muted" variant="small">
                    {column.description}
                  </Text>
                ) : null}
              </View>
            ))}
          </View>

          {rows.map((row, rowIndex) => (
            <View className="flex-row" key={row.key}>
              <View
                className={cn(
                  'border-border bg-muted/30 w-40 border-r p-4',
                  rowIndex < lastRow && 'border-b',
                )}
              >
                <Text className="font-medium">{row.label}</Text>
                {row.description ? (
                  <Text className="mt-1" tone="muted" variant="small">
                    {row.description}
                  </Text>
                ) : null}
              </View>
              {columns.map((column, columnIndex) => (
                <View
                  className={cn(
                    'border-border bg-background min-h-24 flex-1 items-center',
                    'justify-center p-4',
                    rowIndex < lastRow && 'border-b',
                    columnIndex < lastColumn && 'border-r',
                    cellClassName,
                  )}
                  key={`${row.key}-${column.key}`}
                  style={{ minWidth: cellWidth }}
                >
                  <Cell column={column} row={row} />
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function Section({ children, title }: { children: ReactNode; title: SectionTitle }) {
  return (
    <View>
      <Text className="mb-6" variant="h3">
        {title}
      </Text>
      <View className="gap-10">{children}</View>
    </View>
  );
}

/**
 * Makes the overlays see a window as tall as the page, as the web story does. They flip when the
 * real one ends before their frame does, so a `Review` would change with the window's height.
 */
function spreadViewport() {
  const page = globalThis as unknown as Page;
  const property = Object.getOwnPropertyDescriptor(page, 'visualViewport');
  const viewport = page.visualViewport;

  if (!property || !viewport) return;

  const value = new Proxy(viewport, {
    get(target, key) {
      if (key === 'height') return page.document.documentElement.scrollHeight;
      if (key === 'offsetTop') return -page.scrollY;

      const member: unknown = Reflect.get(target, key, target);

      return typeof member === 'function' ? member.bind(target) : member;
    },
  });

  Object.defineProperty(page, 'visualViewport', { configurable: true, value });

  return () => {
    Object.defineProperty(page, 'visualViewport', property);
  };
}

/**
 * Keeps `Spinner` still, as `storybook.css` can't: its loop runs from JavaScript. A layout effect
 * runs before the effects that start the loops.
 */
function stopLoops() {
  // React Native types `loop` as read-only.
  const animated: { loop: typeof Animated.loop } = Animated;
  const { loop } = animated;

  animated.loop = () => ({ reset: () => {}, start: () => {}, stop: () => {} });

  return () => {
    animated.loop = loop;
  };
}

const Story = Object.assign(Layout, {
  Frame,
  Layout,
  Matrix,
  Section,
  SheetFrame,
});

export { Story };
export type { ComponentMatrixCellProps, ComponentMatrixColumn, ComponentMatrixRow };
