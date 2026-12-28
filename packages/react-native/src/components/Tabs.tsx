import { tabsStyles } from '@pickle-ui/core/styles/tabs';
import { createContext, type RefObject, use, useEffect, useRef } from 'react';
import { Pressable, ScrollView, Text, View, type ViewInstance } from 'react-native';

import { composeRefs } from '../lib/compose-refs';
import { tv } from '../lib/tv';
import { labelText } from './helpers/labelText';
import { useControllableState } from './helpers/useControllableState';
import { selectTab, type TabStrip, useTabStrip } from './helpers/useTabStrip';

const tabs = tv({
  extend: tabsStyles,
  slots: {
    countLabel: 'font-sans',
    // React Native has no mask: gradients over the strip's ends stand in for `scroll-fade-x`.
    // shortcut: they show on a surface of another color; draw a mask when React Native has one.
    fade: ['pointer-events-none absolute inset-y-1.5 w-6', 'from-background to-transparent'],
    list: 'shrink',
    tabLabel: 'font-sans',
  },
  variants: {
    side: {
      end: { fade: 'inset-e-0 bg-linear-to-l rtl:bg-linear-to-r' },
      start: { fade: 'inset-s-0 bg-linear-to-r rtl:bg-linear-to-l' },
    },
  },
});

const styles = tabs();

type Orientation = 'horizontal' | 'vertical';

const TabsValueContext = createContext<string | undefined>(undefined);
const TabsSelectContext = createContext<((value: string) => void) | null>(null);
const TabSelectedContext = createContext(false);
const TabStripContext = createContext<null | RefObject<TabStrip>>(null);
const TabsOrientationContext = createContext<Orientation>('horizontal');

// Half the gap between the 32pt tab and a 44pt touch target.
const tabHitSlop = { bottom: 6, top: 6 };

export type TabsCountProps = React.ComponentProps<typeof View> & {
  children: React.ReactNode;
  labelClassName?: string;
};

export type TabsListProps = React.ComponentProps<typeof ScrollView>;

export type TabsPanelProps = React.ComponentProps<typeof View> & {
  /** Shown while the tab with the same `value` is active. */
  value: string;
};

export type TabsProps = React.ComponentProps<typeof View> & {
  /** The first active tab. Unlike on the web, none is active without it or `value`. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The direction the tabs are laid out and scroll in. */
  orientation?: Orientation;
  value?: string;
};

export type TabsTabProps = Omit<React.ComponentProps<typeof Pressable>, 'children'> & {
  /** Text is wrapped in the label; other children, such as a `Tabs.Count`, render as they are. */
  children: React.ReactNode;
  labelClassName?: string;
  value: string;
};

/** A number beside a tab's label, such as the items its panel lists. */
function TabsCount({ children, className, labelClassName, ...props }: TabsCountProps) {
  const selected = use(TabSelectedContext);

  return (
    <View className={styles.count({ className, selected })} {...props}>
      <Text className={styles.countLabel({ className: labelClassName, selected })}>{children}</Text>
    </View>
  );
}

/**
 * Scrolls when its tabs overflow. Sideways, it keeps the selected one in view and fades the ends
 * past which tabs hide.
 * Bleed it into a page's gutter with `className="-mx-4"` and `contentContainerClassName="px-4"`.
 */
function TabsList({
  className,
  contentContainerClassName,
  onContentSizeChange,
  onLayout,
  onScroll,
  ref,
  style,
  ...props
}: TabsListProps) {
  const orientation = use(TabsOrientationContext);
  const { hidesEnd, hidesStart, list, scroll, scrollProps, strip } = useTabStrip({
    onContentSizeChange,
    onLayout,
    onScroll,
  });
  const horizontal = orientation === 'horizontal';

  return (
    <TabStripContext value={strip}>
      <View className={styles.list({ className })} ref={list} style={style}>
        <ScrollView
          contentContainerClassName={styles.listContent({
            className: contentContainerClassName,
            orientation,
          })}
          data-orientation={orientation}
          horizontal={horizontal}
          ref={composeRefs(ref, scroll)}
          role="tablist"
          scrollEventThrottle={16}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          {...scrollProps}
          {...props}
        />
        {horizontal && hidesStart ? <View className={styles.fade({ side: 'start' })} /> : null}
        {horizontal && hidesEnd ? <View className={styles.fade({ side: 'end' })} /> : null}
      </View>
    </TabStripContext>
  );
}

function TabsPanel({ className, value, ...props }: TabsPanelProps) {
  const selected = use(TabsValueContext);
  if (selected !== value) return null;

  return <View className={styles.panel({ className })} role="tabpanel" {...props} />;
}

function TabsRoot({
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  value,
  ...props
}: TabsProps) {
  const [selected, setSelected] = useControllableState(value, defaultValue, onValueChange);

  return (
    <TabsValueContext value={selected}>
      <TabsSelectContext value={setSelected}>
        <TabsOrientationContext value={orientation}>
          <View {...props} />
        </TabsOrientationContext>
      </TabsSelectContext>
    </TabsValueContext>
  );
}

function TabsTab({
  children,
  className,
  disabled,
  labelClassName,
  onPress,
  ref,
  value,
  ...props
}: TabsTabProps) {
  const select = use(TabsSelectContext);
  if (!select) throw new Error('Tabs.Tab must be inside Tabs.');

  const active = use(TabsValueContext) === value;
  const strip = use(TabStripContext);
  const tab = useRef<ViewInstance>(null);

  useEffect(() => {
    if (!active || !strip) return;
    selectTab(strip.current, tab.current);
  }, [active, strip]);

  return (
    <Pressable
      aria-selected={active}
      className={styles.tab({ className, disabled: Boolean(disabled), selected: active })}
      // For inspection, as Base UI sets them on the web.
      data-active={active || undefined}
      data-disabled={disabled || undefined}
      disabled={disabled}
      hitSlop={tabHitSlop}
      onPress={(event) => {
        onPress?.(event);
        if (!active) select(value);
      }}
      ref={composeRefs(ref, tab)}
      role="tab"
      {...props}
    >
      <TabSelectedContext value={active}>
        {labelText(children, styles.tabLabel({ className: labelClassName, selected: active }))}
      </TabSelectedContext>
    </Pressable>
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
