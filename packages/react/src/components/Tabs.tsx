'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import * as React from 'react';

import { useComposedRefs } from '../lib/compose-refs';
import { cn } from '../lib/utils';

type TabsIndicatorProps = React.ComponentProps<typeof TabsPrimitive.Indicator>;
type TabsListProps = React.ComponentProps<typeof TabsPrimitive.List>;
type TabsPanelProps = React.ComponentProps<typeof TabsPrimitive.Panel>;
type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root>;
type TabsTabProps = React.ComponentProps<typeof TabsPrimitive.Tab>;

/** Scrolls the list sideways, never the page, until its active tab shows; a tab wider than the list shows its start. */
function revealActiveTab(list: HTMLElement) {
  const tab = [...list.querySelectorAll<HTMLElement>('[role="tab"][data-active]')].find(
    (node) => node.closest('[role="tablist"]') === list,
  );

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

/** Slides under the active tab, in CSS, from Base UI's `--active-tab-*` variables. Place it inside `Tabs.List`. */
function TabsIndicator({ className, renderBeforeHydration = true, ...props }: TabsIndicatorProps) {
  return (
    <TabsPrimitive.Indicator
      className={cn(
        'bg-primary absolute top-0 left-0 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) rounded-lg transition-[translate,width,height] duration-200 ease-out motion-reduce:transition-none',
        className,
      )}
      data-slot="tabs-indicator"
      renderBeforeHydration={renderBeforeHydration}
      {...props}
    />
  );
}

/** Scrolls sideways when its tabs overflow and keeps the active one in view. */
function TabsList({ className, ref, ...props }: TabsListProps) {
  const listRef = React.useRef<HTMLDivElement>(null);
  const composedRef = useComposedRefs(ref, listRef);

  React.useEffect(() => {
    const list = listRef.current;

    if (!list) {
      return;
    }

    revealActiveTab(list);
    const observer = new MutationObserver(() => revealActiveTab(list));

    // A new active tab, or a tab added or renamed, can leave the active one out of view.
    observer.observe(list, {
      attributeFilter: ['data-active'],
      characterData: true,
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  return (
    <TabsPrimitive.List
      className={cn(
        'group/tabs-list relative -m-1 flex scroll-px-1 gap-2 overflow-x-auto p-1 [scrollbar-width:none] data-[orientation=vertical]:flex-col [&::-webkit-scrollbar]:hidden',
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
        'focus-visible:ring-ring focus-visible:ring-offset-background rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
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
        // The active tab is filled, or transparent over the list's sliding `Tabs.Indicator`.
        "bg-muted text-foreground not-data-active:hover:bg-accent data-active:bg-primary data-active:text-primary-foreground focus-visible:ring-ring focus-visible:ring-offset-background group-has-[[data-slot=tabs-indicator]]/tabs-list:data-active:bg-transparent relative inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-base font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-64 sm:text-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="tabs-tab"
      {...props}
    />
  );
}

const Tabs = Object.assign(TabsRoot, {
  Indicator: TabsIndicator,
  List: TabsList,
  Panel: TabsPanel,
  Tab: TabsTab,
});

export { Tabs, TabsIndicator, TabsList, TabsPanel, TabsRoot, TabsTab };
export type { TabsIndicatorProps, TabsListProps, TabsPanelProps, TabsProps, TabsTabProps };
