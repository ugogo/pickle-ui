'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import * as React from 'react';

import { useIsomorphicLayoutEffect } from '../hooks/use-isomorphic-layout-effect';
import { useComposedRefs } from '../lib/compose-refs';
import { cn } from '../lib/utils';

type TabsIndicatorProps = React.ComponentProps<typeof TabsPrimitive.Indicator>;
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
 * Slides under the active tab, in CSS, from Base UI's `--active-tab-*` variables. Place it inside `Tabs.List`.
 * It renders before hydration through an inline script; under a strict CSP, give Base UI a nonce or pass `renderBeforeHydration={false}`.
 */
function TabsIndicator({
  className,
  ref,
  renderBeforeHydration = true,
  ...props
}: TabsIndicatorProps) {
  const [indicator, setIndicator] = React.useState<HTMLSpanElement | null>(null);
  const composedRef = useComposedRefs(ref, setIndicator);

  // While it slides, the list is `data-sliding` and each tab whose centre it covers is `data-covered`: a label's
  // colour follows the fill actually under it, whatever the tabs' widths or a fast second click.
  React.useEffect(() => {
    const list = indicator?.closest<HTMLElement>('[role="tablist"]');

    if (!indicator || !list) {
      return;
    }

    let frame = 0;
    const follow = () => {
      const sliding = indicator.getAnimations().length > 0;
      const { bottom, left, right, top } = indicator.getBoundingClientRect();

      for (const tab of list.querySelectorAll<HTMLElement>('[role="tab"]')) {
        const box = tab.getBoundingClientRect();
        const x = (box.left + box.right) / 2;
        const y = (box.top + box.bottom) / 2;

        tab.toggleAttribute(
          'data-covered',
          sliding && x > left && x < right && y > top && y < bottom,
        );
      }

      list.toggleAttribute('data-sliding', sliding);
      frame = sliding ? requestAnimationFrame(follow) : 0;
    };
    const start = () => {
      if (!frame) {
        follow();
      }
    };

    indicator.addEventListener('transitionrun', start);

    return () => {
      indicator.removeEventListener('transitionrun', start);
      cancelAnimationFrame(frame);
    };
  }, [indicator]);

  return (
    <TabsPrimitive.Indicator
      className={cn(
        'bg-primary absolute top-0 left-0 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) rounded-lg transition-[translate,width,height] duration-180 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
        className,
      )}
      data-slot="tabs-indicator"
      ref={composedRef}
      renderBeforeHydration={renderBeforeHydration}
      {...props}
    />
  );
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
        'group/tabs-list scroll-fade-x relative -m-1 flex scroll-px-6 gap-2 overflow-x-auto overscroll-x-contain p-1 [scrollbar-width:none] data-[orientation=vertical]:flex-col [&::-webkit-scrollbar]:hidden',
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
        // While the indicator slides, its label is light exactly where the fill covers it.
        "bg-muted text-foreground not-data-active:hover:bg-accent data-active:bg-primary data-active:text-primary-foreground focus-visible:ring-ring focus-visible:ring-offset-background group-has-[[data-slot=tabs-indicator]]/tabs-list:data-active:bg-transparent relative inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-base font-medium whitespace-nowrap transition-[color,background-color] duration-180 ease-[cubic-bezier(0.23,1,0.32,1)] outline-none group-has-[[data-slot=tabs-indicator]]/tabs-list:transition-[background-color] group-data-sliding/tabs-list:not-data-covered:text-foreground group-data-sliding/tabs-list:data-covered:text-primary-foreground motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-64 sm:text-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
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
