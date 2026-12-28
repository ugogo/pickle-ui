'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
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
    // Inverted on the active tab, whose primary fill would hide a muted pill.
    count: 'flex in-aria-selected:bg-primary-foreground',
    countLabel: 'in-aria-selected:text-primary',
    list: [
      // `scroll-fade-x` fades as wide as the scroll padding, so a revealed or focused tab clears it.
      'scroll-fade-x -m-1 flex scroll-px-6 overflow-x-auto overscroll-x-contain',
      'p-1 scrollbar-none',
      // Room for the tabs' 44px touch targets, which the list would clip.
      'pointer-coarse:-my-1.5 pointer-coarse:py-1.5',
      'data-[orientation=vertical]:flex-col',
      '[&::-webkit-scrollbar]:hidden',
    ],
    tab: [
      'relative inline-flex shrink-0 cursor-pointer whitespace-nowrap',
      'transition-[color,background-color,scale]',
      'ease-out-strong motion-safe:active:scale-[0.96]',
      'not-data-active:hover:bg-accent',
      // Unlike coss, the active tab fills itself: a sliding indicator puts a label on the wrong fill.
      'data-active:bg-primary',
      touch.target,
      // The count sits as far from the end as from the top and bottom.
      'has-data-[slot=tabs-count]:pe-1.5',
      'data-disabled:pointer-events-none data-disabled:opacity-64',
      '[&_svg]:pointer-events-none [&_svg]:shrink-0',
      "[&_svg:not([class*='size-'])]:size-4",
    ],
    tabLabel: 'data-active:text-primary-foreground',
  },
});

const styles = tabs();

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
  return (
    <span
      className={styles.count({ className: [styles.countLabel(), className] })}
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
      className={cn(styles.list(), styles.listContent(), className)}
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

function TabsTab({ className, ...props }: TabsTabProps) {
  return (
    <TabsPrimitive.Tab
      className={cn(styles.tab(), styles.tabLabel(), className)}
      data-slot="tabs-tab"
      {...props}
    />
  );
}

/** Switches between panels that share one place. */
const Tabs = Object.assign(TabsRoot, {
  Count: TabsCount,
  List: TabsList,
  Panel: TabsPanel,
  Tab: TabsTab,
});

export { Tabs };
