import { tabsStyles } from '@pickle-ui/core/styles/tabs';
import { createContext, use } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { tv } from '../lib/tv';
import { labelText } from './helpers/labelText';
import { useControllableState } from './helpers/useControllableState';

const tabs = tv({
  extend: tabsStyles,
  slots: {
    countLabel: 'font-sans',
    list: 'grow-0',
    tabLabel: 'font-sans',
  },
});

const styles = tabs();

type Orientation = 'horizontal' | 'vertical';

const TabsValueContext = createContext<string | undefined>(undefined);
const TabsSelectContext = createContext<((value: string) => void) | null>(null);
const TabSelectedContext = createContext(false);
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

/** Scrolls when its tabs overflow. */
// shortcut: doesn't scroll an active tab past the edge into view, as the web does; add it when a
// strip outgrows a phone.
function TabsList({ className, contentContainerClassName, ...props }: TabsListProps) {
  const orientation = use(TabsOrientationContext);

  return (
    <ScrollView
      className={styles.list({ className })}
      contentContainerClassName={styles.listContent({
        className: contentContainerClassName,
        orientation,
      })}
      data-orientation={orientation}
      horizontal={orientation === 'horizontal'}
      role="tablist"
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      {...props}
    />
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
  value,
  ...props
}: TabsTabProps) {
  const select = use(TabsSelectContext);
  if (!select) throw new Error('Tabs.Tab must be inside Tabs.');

  const active = use(TabsValueContext) === value;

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
