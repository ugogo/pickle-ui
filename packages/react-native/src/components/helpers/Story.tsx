import type { PortalProps } from '@rn-primitives/dialog';

import { PortalHost } from '@rn-primitives/portal';
import { type Icon as TablerIconComponent } from '@tabler/icons-react-native';
import { type ComponentType, type ReactNode, useId, useState } from 'react';
import { Platform, ScrollView, View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { cn } from '../../lib/cn';
import { Text } from '../Text';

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

/** Where an overlay's `portalProps` send it: a DOM element on the web, a `PortalHost` on native. */
type FramePortalProps = Pick<PortalProps, 'container' | 'hostName'>;

/** The sections of a `Review`, in the order they come in. */
type SectionTitle = 'Edge cases' | 'Sizes' | 'Variants and states';

/**
 * A stand-in for the screen, so a `Review` draws its overlays open and in place.
 * `children` gets the `portalProps` to pass to the overlay's `Content`.
 */
function Frame({
  children,
  className,
}: {
  children: (portalProps: FramePortalProps) => ReactNode;
  className?: string;
}) {
  const hostName = useId();
  // react-native-web renders a `View` as a DOM element, the container Radix's portal takes.
  const [container, setContainer] = useState<PortalProps['container']>(null);
  const web = Platform.OS === 'web';

  return (
    <View
      className={cn('relative h-80 w-full overflow-hidden', className)}
      ref={web ? setContainer : undefined}
      // Makes the overlays' `fixed` parts fill the frame on the web, not the window.
      style={web ? { transform: [{ translateX: 0 }] } : undefined}
    >
      {web ? (
        container ? (
          children({ container })
        ) : null
      ) : (
        <>
          {children({ hostName })}
          <PortalHost name={hostName} />
        </>
      )}
    </View>
  );
}

/**
 * A Tabler icon, the library the web stories use, dimmed and pulled in like
 * the web `Button` styles its `svg`s. React Native has no `currentColor`, so
 * `className` sets its color with the label's class (`text-primary-foreground`,
 * …) and `size` follows the button's (14 for `xs`, 18 for `xl`).
 */
function Icon({
  className,
  icon: TablerIcon,
  size = 16,
}: {
  className?: string;
  icon: TablerIconComponent;
  size?: number;
}) {
  const style = useResolveClassNames(cn('text-foreground -mx-0.5 opacity-80', className));

  return (
    <TablerIcon
      accessibilityElementsHidden
      color={style.color}
      importantForAccessibility="no-hide-descendants"
      size={size}
      strokeWidth={2}
      style={style}
    />
  );
}

/** A labelled box for the layout stories. */
function Item({ children, className }: { children: string; className?: string }) {
  return (
    <View
      className={cn(
        'border-border bg-muted items-center justify-center rounded-md border px-4 py-3',
        className,
      )}
    >
      <Text>{children}</Text>
    </View>
  );
}

// Same layout as `Story` in @pickle-ui/react, built on React Native
// primitives: a 10rem column of row labels, then one column per matrix
// column that grows from 8rem, like the web's `minmax(8rem, 1fr)`, since React
// Native has no CSS grid.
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
    <View
      className="bg-background min-h-screen"
      id="story-review"
      ref={Platform.OS === 'web' ? keepScrolling : undefined}
    >
      <View className={cn('mx-auto w-full px-8 py-12', className)}>
        <View className="mb-12">
          <Text variant="h1">{title}</Text>
        </View>
        <View className="gap-16">{children}</View>
      </View>
    </View>
  );
}

/** A DOM node, which the package's types don't include. */
type Listenable = Record<
  'addEventListener' | 'removeEventListener',
  (type: string, listener: (event: { stopPropagation: () => void }) => void) => void
>;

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

function Matrix({ Cell, cellClassName, className, columns, rows, title }: ComponentMatrixProps) {
  return (
    <View>
      {title ? (
        <Text className="mb-3" variant="h4">
          {title}
        </Text>
      ) : null}
      <ScrollView
        className={cn('border-border bg-card/20 rounded-md border', className)}
        contentContainerClassName="w-full"
        horizontal
      >
        <View className="flex-1">
          <View className="flex-row">
            <View className="border-border bg-muted/30 w-40 border-r border-b p-3" />
            {columns.map((column, columnIndex) => (
              <View
                className={cn(
                  'border-border bg-muted/30 min-w-32 flex-1 border-b p-3',
                  columnIndex < columns.length - 1 && 'border-r',
                )}
                key={column.key}
              >
                <Text className="text-sm font-medium">{column.label}</Text>
                {column.description ? (
                  <Text className="mt-1 text-xs" tone="muted">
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
                  'border-border bg-background/80 w-40 border-r p-3',
                  rowIndex < rows.length - 1 && 'border-b',
                )}
              >
                <Text className="text-sm font-medium">{row.label}</Text>
                {row.description ? (
                  <Text className="mt-1 max-w-40 text-xs" tone="muted">
                    {row.description}
                  </Text>
                ) : null}
              </View>
              {columns.map((column, columnIndex) => (
                <View
                  className={cn(
                    'border-border bg-background/55 min-h-24 min-w-32 flex-1 items-center',
                    'justify-center p-4',
                    rowIndex < rows.length - 1 && 'border-b',
                    columnIndex < columns.length - 1 && 'border-r',
                    cellClassName,
                  )}
                  key={`${row.key}-${column.key}`}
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

const Story = Object.assign(Layout, {
  Frame,
  Icon,
  Item,
  Layout,
  Matrix,
  Section,
});

export { Story };
export type { ComponentMatrixCellProps, ComponentMatrixColumn, ComponentMatrixRow };
