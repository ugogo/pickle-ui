'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import * as React from 'react';

import { useIsomorphicLayoutEffect } from '../hooks/use-isomorphic-layout-effect';
import { composeRefs } from '../lib/compose-refs';
import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { touch } from './styles/touch';

const tabs = tv({
  slots: {
    // Inverted on the active tab, whose primary fill would hide a muted pill.
    count: [
      'bg-background/70 text-muted-foreground grid h-5 min-w-5 place-items-center',
      'rounded-sm px-1.5 text-[.625rem] leading-3 font-medium tabular-nums',
      'in-aria-selected:bg-primary-foreground in-aria-selected:text-primary',
    ],
    list: [
      // `scroll-fade-x` fades as wide as the scroll padding, so a revealed or focused tab clears it.
      'scroll-fade-x -m-1 flex scroll-px-6 gap-2 overflow-x-auto overscroll-x-contain',
      'p-1 scrollbar-none',
      // Room for the tabs' 44px touch targets, which the list would clip.
      'pointer-coarse:-my-1.5 pointer-coarse:py-1.5',
      'data-[orientation=vertical]:flex-col',
      '[&::-webkit-scrollbar]:hidden',
    ],
    panel: 'rounded-lg',
    tab: [
      'bg-muted text-foreground relative inline-flex h-8 shrink-0 cursor-pointer',
      'items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium',
      'whitespace-nowrap transition-[color,background-color,scale]',
      'ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:active:scale-[0.96]',
      'not-data-active:hover:bg-accent',
      // Unlike coss, the active tab fills itself: a sliding indicator puts a label on the wrong fill.
      'data-active:bg-primary data-active:text-primary-foreground',
      touch.target,
      // The count sits as far from the end as from the top and bottom.
      'has-data-[slot=tabs-count]:pe-1.5',
      'data-disabled:pointer-events-none data-disabled:opacity-64',
      '[&_svg]:pointer-events-none [&_svg]:shrink-0',
      "[&_svg:not([class*='size-'])]:size-4",
    ],
  },
});

const styles = tabs();

type TabsCountProps = React.ComponentProps<'span'>;
type TabsListProps = React.ComponentProps<typeof TabsPrimitive.List>;
type TabsPanelProps = React.ComponentProps<typeof TabsPrimitive.Panel>;
type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root>;
type TabsTabProps = React.ComponentProps<typeof TabsPrimitive.Tab>;

function findActiveTab(list: HTMLElement) {
  return [...list.querySelectorAll<HTMLElement>('[role="tab"][data-active]')].find(
    (node) => node.closest('[role="tablist"]') === list,
  );
}

/** Scrolls the list sideways, never the page, until its active tab shows; a tab wider than the list shows its start. */
function revealActiveTab(list: HTMLElement) {
  const tab = findActiveTab(list);

  if (!tab) {
    return;
  }

  const { left, right } = tab.getBoundingClientRect();
  const visible = list.getBoundingClientRect();
  // `auto` reads as NaN.
  const padding = parseFloat(getComputedStyle(list).scrollPaddingInlineStart) || 0;
  const pastEnd = Math.max(0, right - visible.right + padding);

  list.scrollLeft += Math.min(left - visible.left - padding, pastEnd);
}

/** A number beside a tab's label, such as the items its panel lists. */
function TabsCount({ className, ...props }: TabsCountProps) {
  return <span className={styles.count({ className })} data-slot="tabs-count" {...props} />;
}

/**
 * Scrolls sideways when its tabs overflow, keeps the active one in view and fades the ends past which tabs hide.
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
    // Only a new active tab or a change inside it (a rename): other changes leave a strip the user scrolled alone.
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
      className={cn(styles.list(), className)}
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

// No layout classes: a `render` element's own (`<YStack gap={6} />`) would clash with them outside `cn`.
function TabsRoot(props: TabsProps) {
  return <TabsPrimitive.Root data-slot="tabs" {...props} />;
}

function TabsTab({ className, ...props }: TabsTabProps) {
  return (
    <TabsPrimitive.Tab className={cn(styles.tab(), className)} data-slot="tabs-tab" {...props} />
  );
}

/** Switches between panels that share one place. */
const Tabs = Object.assign(TabsRoot, {
  Count: TabsCount,
  List: TabsList,
  Panel: TabsPanel,
  Tab: TabsTab,
});

export { Tabs, TabsCount, TabsList, TabsPanel, TabsRoot, TabsTab };
export type { TabsCountProps, TabsListProps, TabsPanelProps, TabsProps, TabsTabProps };
