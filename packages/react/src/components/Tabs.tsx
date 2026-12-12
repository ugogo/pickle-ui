'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import * as React from 'react';

import { useIsomorphicLayoutEffect } from '../hooks/use-isomorphic-layout-effect';
import { useComposedRefs } from '../lib/compose-refs';
import { cn } from '../lib/utils';
import { buttonPressClassName } from './Button';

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

/**
 * Scrolls sideways when its tabs overflow, keeps the active one in view and fades the ends past which tabs hide.
 * Bleed it into a page's gutter with `-mx-4 px-4`.
 */
function TabsList({ className, ref, ...props }: TabsListProps) {
  // State, not a ref: a new node (another `render` element) is observed in its turn.
  const [list, setList] = React.useState<HTMLDivElement | null>(null);
  const composedRef = useComposedRefs(ref, setList);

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
      className={cn(
        // `scroll-fade-x` fades as wide as the scroll padding, so a revealed or focused tab clears it.
        'scroll-fade-x -m-1 flex scroll-px-6 gap-2 overflow-x-auto overscroll-x-contain',
        'p-1 scrollbar-none',
        'data-[orientation=vertical]:flex-col',
        '[&::-webkit-scrollbar]:hidden',
        className,
      )}
      data-slot="tabs-list"
      ref={composedRef}
      {...props}
    />
  );
}

function TabsPanel({ className, ...props }: TabsPanelProps) {
  return (
    <TabsPrimitive.Panel
      className={cn(
        'rounded-lg outline-none',
        'focus-visible:ring-ring focus-visible:ring-offset-background',
        'focus-visible:ring-2 focus-visible:ring-offset-1',
        className,
      )}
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
    <TabsPrimitive.Tab
      className={cn(
        buttonPressClassName,
        'bg-muted text-foreground relative inline-flex h-8 shrink-0 cursor-pointer',
        'items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium',
        'whitespace-nowrap transition-[color,background-color,scale] outline-none',
        'not-data-active:hover:bg-accent',
        'data-active:bg-primary data-active:text-primary-foreground',
        'focus-visible:ring-ring focus-visible:ring-offset-background',
        'focus-visible:ring-2 focus-visible:ring-offset-1',
        'pointer-coarse:after:absolute pointer-coarse:after:size-full',
        'pointer-coarse:after:min-h-11',
        'disabled:pointer-events-none disabled:opacity-64',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0',
        "[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="tabs-tab"
      {...props}
    />
  );
}

const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Panel: TabsPanel,
  Tab: TabsTab,
});

export { Tabs, TabsList, TabsPanel, TabsRoot, TabsTab };
export type { TabsListProps, TabsPanelProps, TabsProps, TabsTabProps };
