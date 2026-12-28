import { tabsStyles } from '@pickle-ui/core/styles/tabs';
import { createContext, use } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { tv } from '../lib/tv';
import { labelText } from './helpers/labelText';
import { useControllableState } from './helpers/useControllableState';

const tabs = tv({
  extend: tabsStyles,
  slots: {
    // Inverted on the active tab, whose primary fill would hide a muted count.
    count: 'data-active:bg-primary-foreground',
    countLabel: 'data-active:text-primary font-sans',
    list: 'grow-0',
    tabLabel: 'font-sans',
  },
  variants: {
    // The press a web tab shows on hover. Not a `data-*` class: Uniwind has no `not-data-active:`.
    active: { false: { tab: 'active:bg-accent' } },
  },
});

const styles = tabs();

const TabsValueContext = createContext<string | undefined>(undefined);
const TabsSelectContext = createContext<((value: string) => void) | null>(null);
const TabActiveContext = createContext(false);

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
  // `undefined`, not `false`: the web build writes `data-active="false"`, which would match.
  const active = use(TabActiveContext) || undefined;

  return (
    <View className={styles.count({ className })} data-active={active} {...props}>
      <Text className={styles.countLabel({ className: labelClassName })} data-active={active}>
        {children}
      </Text>
    </View>
  );
}

/** Scrolls sideways when its tabs overflow. */
// shortcut: doesn't scroll an active tab past the edge into view, as the web does; add it when a
// strip outgrows a phone.
function TabsList({ className, contentContainerClassName, ...props }: TabsListProps) {
  return (
    <ScrollView
      className={styles.list({ className })}
      contentContainerClassName={styles.listContent({ className: contentContainerClassName })}
      horizontal
      role="tablist"
      showsHorizontalScrollIndicator={false}
      {...props}
    />
  );
}

function TabsPanel({ className, value, ...props }: TabsPanelProps) {
  const selected = use(TabsValueContext);
  if (selected !== value) return null;

  return <View className={styles.panel({ className })} role="tabpanel" {...props} />;
}

function TabsRoot({ defaultValue, onValueChange, value, ...props }: TabsProps) {
  const [selected, setSelected] = useControllableState(value, defaultValue, onValueChange);

  return (
    <TabsValueContext value={selected}>
      <TabsSelectContext value={setSelected}>
        <View {...props} />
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
  value,
  ...props
}: TabsTabProps) {
  const select = use(TabsSelectContext);
  if (!select) throw new Error('Tabs.Tab must be inside Tabs.');

  const active = use(TabsValueContext) === value;

  return (
    <Pressable
      aria-selected={active}
      className={styles.tab({ active, className })}
      data-active={active || undefined}
      data-disabled={disabled || undefined}
      disabled={disabled}
      hitSlop={tabHitSlop}
      onPress={(event) => {
        onPress?.(event);
        if (!active) select(value);
      }}
      role="tab"
      {...props}
    >
      <TabActiveContext value={active}>
        {labelText(children, styles.tabLabel({ className: labelClassName }), active)}
      </TabActiveContext>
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
