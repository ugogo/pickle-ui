import { tabsStyles } from '@pickle-ui/core/styles/tabs';
import { createContext, type RefObject, use, useEffect, useRef } from 'react';
import { Pressable, ScrollView, Text, View, type ViewInstance } from 'react-native';

import { cn } from '../lib/cn';
import { composeRefs } from '../lib/compose-refs';
import { tv } from '../lib/tv';
import { InRowContext } from './helpers/InRowContext';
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
    tabLabel: 'shrink font-sans',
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

// Half the gap between the 32pt tab and a 44pt touch target. Sideways, half the gap between two
// tabs, for a short label ("All").
const tabHitSlop = { bottom: 6, left: 4, right: 4, top: 6 };

export type TabsCountProps = React.ComponentProps<typeof View> & {
  children: React.ReactNode;
  classNames?: Partial<Record<'label', string>>;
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
  classNames?: Partial<Record<'label', string>>;
  value: string;
};

/** A number beside a tab's label, such as the items its panel lists. */
function TabsCount({ children, className, classNames, ...props }: TabsCountProps) {
  const isSelected = use(TabSelectedContext);

  return (
    <View className={cn(styles.count({ selected: isSelected }), className)} {...props}>
      <Text className={cn(styles.countLabel({ selected: isSelected }), classNames?.label)}>
        {children}
      </Text>
    </View>
  );
}

/**
 * Scrolls when its tabs overflow. Sideways, it keeps the selected one in view and fades the ends
 * past which tabs hide.
 * Bleed it into a page's gutter with `className="-mx-4"` and `contentContainerClassName="px-4"`.
 */
function TabsList({ className, contentContainerClassName, ref, style, ...props }: TabsListProps) {
  const orientation = use(TabsOrientationContext);
  const { hasHiddenEnd, hasHiddenStart, list, scroll, scrollProps, strip } = useTabStrip(props);
  const isHorizontal = orientation === 'horizontal';

  return (
    <TabStripContext value={strip}>
      <View className={cn(styles.list(), className)} ref={list} style={style}>
        <ScrollView
          contentContainerClassName={cn(
            styles.listContent({ orientation }),
            contentContainerClassName,
          )}
          data-orientation={orientation}
          horizontal={isHorizontal}
          ref={composeRefs(ref, scroll)}
          role="tablist"
          scrollEventThrottle={16}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          {...props}
          {...scrollProps}
        />
        {isHorizontal && hasHiddenStart ? (
          <View className={styles.fade({ side: 'start' })} />
        ) : null}
        {isHorizontal && hasHiddenEnd ? <View className={styles.fade({ side: 'end' })} /> : null}
      </View>
    </TabStripContext>
  );
}

function TabsPanel({ className, value, ...props }: TabsPanelProps) {
  const selected = use(TabsValueContext);
  if (selected !== value) return null;

  return <View className={cn(styles.panel(), className)} role="tabpanel" {...props} />;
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
  classNames,
  disabled,
  onPress,
  ref,
  value,
  ...props
}: TabsTabProps) {
  const select = use(TabsSelectContext);
  const activeValue = use(TabsValueContext);
  const strip = use(TabStripContext);
  const tab = useRef<ViewInstance>(null);

  if (!select) throw new Error('Tabs.Tab must be inside Tabs.');

  const isActive = activeValue === value;
  const isDisabled = Boolean(disabled);

  useEffect(() => {
    if (!isActive || !strip) return;
    return selectTab(strip.current, tab.current);
  }, [isActive, strip]);

  return (
    <Pressable
      aria-selected={isActive}
      className={cn(styles.tab({ disabled: isDisabled, selected: isActive }), className)}
      // For inspection, as Base UI sets them on the web.
      data-active={isActive || undefined}
      data-disabled={isDisabled || undefined}
      disabled={isDisabled}
      hitSlop={tabHitSlop}
      onPress={(event) => {
        onPress?.(event);
        if (!isActive) select(value);
      }}
      ref={composeRefs(ref, tab)}
      role="tab"
      {...props}
    >
      <TabSelectedContext value={isActive}>
        <InRowContext value>
          {labelText(children, cn(styles.tabLabel({ selected: isActive }), classNames?.label), 1)}
        </InRowContext>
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
