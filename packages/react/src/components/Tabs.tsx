'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { useRender } from '@base-ui/react/use-render';
import { tabsStyles } from '@pickle-ui/core/styles/tabs';
import * as React from 'react';

import { useIsomorphicLayoutEffect } from '../hooks/use-isomorphic-layout-effect';
import { composeRefs } from '../lib/compose-refs';
import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { touch } from './styles/touch';

const tabs = tv({
  extend: tabsStyles,
  slots: {
    list: [
      // `scroll-fade-x` fades as wide as the scroll padding, so a revealed or focused tab clears it.
      'scroll-fade-x scroll-px-6 overflow-x-auto overscroll-x-contain',
      'scrollbar-none [&::-webkit-scrollbar]:hidden',
    ],
    tab: [
      'relative cursor-pointer whitespace-nowrap',
      // No color transition: switching fast, the tab left behind would still look selected.
      'transition-[scale] ease-out-strong motion-safe:active:scale-[0.96]',
      touch.target,
      'data-disabled:pointer-events-none',
      '[&_svg]:pointer-events-none [&_svg]:shrink-0',
      "[&_svg:not([class*='size-'])]:size-4",
    ],
  },
  variants: {
    selected: {
      false: {
        tab: [
          // The hover fades on its own layer, so the selected fill doesn't.
          'isolate before:absolute before:inset-0 before:-z-1 before:rounded-[inherit]',
          'before:bg-accent before:opacity-0 before:transition-opacity',
          'hover:before:opacity-100',
        ],
      },
    },
  },
});

const styles = tabs();

const TabSelectedContext = React.createContext(false);

export type TabsCountProps = React.ComponentProps<'span'>;
export type TabsListProps = React.ComponentProps<typeof TabsPrimitive.List>;
export type TabsPanelProps = React.ComponentProps<typeof TabsPrimitive.Panel>;
export type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root>;
export type TabsTabProps = React.ComponentProps<typeof TabsPrimitive.Tab>;

function findActiveTab(list: HTMLElement) {
  return list.querySelector<HTMLElement>('[role="tab"][data-active]');
}

/** Scrolls the list, never the page, until its active tab shows, or the start of a wider one. */
function revealActiveTab(list: HTMLElement) {
  const tab = findActiveTab(list);

  if (!tab) {
    return;
  }

  const { left, right } = tab.getBoundingClientRect();
  const visible = list.getBoundingClientRect();
  // `auto` reads as NaN.
  const { direction, scrollPaddingInlineStart } = getComputedStyle(list);
  const padding = parseFloat(scrollPaddingInlineStart) || 0;
  const pastLeft = left - visible.left - padding;
  const pastRight = right - visible.right + padding;

  list.scrollLeft +=
    direction === 'rtl'
      ? Math.max(pastRight, Math.min(0, pastLeft))
      : Math.min(pastLeft, Math.max(0, pastRight));
}

/** A number beside a tab's label, such as the items its panel lists. */
function TabsCount({ className, ...props }: TabsCountProps) {
  const selected = React.use(TabSelectedContext);

  return (
    <span
      className={styles.count({
        className: [styles.countLabel({ selected }), className],
        selected,
      })}
      data-slot="tabs-count"
      {...props}
    />
  );
}

/**
 * Scrolls sideways when its tabs overflow, keeps the active one in view and fades the ends past
 * which tabs hide.
 * Bleed it into a page's gutter with `-mx-4 px-4`.
 */
function TabsList({ className, ref, ...props }: TabsListProps) {
  // State, not a ref: a new node (another `render` element) is observed in its turn.
  const [list, setList] = React.useState<HTMLDivElement | null>(null);

  // Before paint, so the strip never shows scrolled to its start first.
  useIsomorphicLayoutEffect(() => {
    if (!list) {
      return;
    }

    revealActiveTab(list);

    // Only a new or renamed active tab: other changes leave a strip the user scrolled alone.
    const observer = new MutationObserver((records) => {
      const tab = findActiveTab(list);

      if (records.some((record) => record.type === 'attributes' || tab?.contains(record.target))) {
        revealActiveTab(list);
      }
    });

    observer.observe(list, {
      attributeFilter: ['data-active'],
      characterData: true,
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [list]);

  return (
    <TabsPrimitive.List
      className={cn(
        ({ orientation }: TabsPrimitive.List.State) =>
          styles.list({ className: styles.listContent({ orientation }) }),
        className,
      )}
      data-slot="tabs-list"
      ref={composeRefs(ref, setList)}
      {...props}
    />
  );
}

function TabsPanel({ className, ...props }: TabsPanelProps) {
  return (
    <TabsPrimitive.Panel
      className={cn(styles.panel(), className)}
      data-slot="tabs-panel"
      {...props}
    />
  );
}

// No layout classes: a `render` element's own (`<YStack gap={6} />`) would clash with them.
function TabsRoot(props: TabsProps) {
  return <TabsPrimitive.Root data-slot="tabs" {...props} />;
}

function TabsTab({ className, render, ...props }: TabsTabProps) {
  return (
    <TabsPrimitive.Tab
      className={cn(
        ({ active, disabled }: TabsPrimitive.Tab.State) =>
          styles.tab({
            className: styles.tabLabel({ selected: active }),
            disabled,
            selected: active,
          }),
        className,
      )}
      data-slot="tabs-tab"
      render={(tabProps, state) => (
        <TabsTabElement render={render} state={state} tabProps={tabProps} />
      )}
      {...props}
    />
  );
}

/** Base UI gives a tab's state to `render` only: this passes it on to `Tabs.Count`. */
function TabsTabElement({
  render,
  state,
  tabProps,
}: Pick<TabsTabProps, 'render'> & {
  state: TabsPrimitive.Tab.State;
  tabProps: React.ComponentPropsWithRef<'button'>;
}) {
  const element = useRender({
    defaultTagName: 'button',
    props: { ...tabProps },
    render: typeof render === 'function' ? (elementProps) => render(elementProps, state) : render,
  });

  return <TabSelectedContext value={state.active}>{element}</TabSelectedContext>;
}

/** Switches between panels that share one place. */
const Tabs = Object.assign(TabsRoot, {
  Count: TabsCount,
  List: TabsList,
  Panel: TabsPanel,
  Tab: TabsTab,
});

export { Tabs };
