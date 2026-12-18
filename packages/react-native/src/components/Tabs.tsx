import { Children, createContext, isValidElement, use } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { tv } from '../lib/tv';
import { useControllableState } from './helpers/useControllableState';

// Same dimensions and colors as `Tabs` in @pickle-ui/react on a phone.
const tabs = tv({
  slots: {
    // Pulled into the tab's end padding, so it sits as far from the end as from the top and bottom.
    count: [
      'bg-background/70 h-5 min-w-5 items-center justify-center rounded-sm px-1.5',
      '-me-1.5',
    ],
    countLabel: 'text-muted-foreground font-sans text-caption font-medium tabular-nums',
    // Room for the tabs' 44pt `hitSlop`, which the scroll view would clip.
    list: '-my-1.5 grow-0',
    listContent: 'gap-2 py-1.5',
    panel: 'rounded-lg',
    tab: [
      'bg-muted h-8 flex-row items-center justify-center gap-2 rounded-lg px-3',
      'disabled:opacity-64',
    ],
    tabLabel: 'text-foreground font-sans text-sm font-medium',
  },
  variants: {
    // Inverted on the active tab, whose primary fill would hide a muted count.
    active: {
      false: { tab: 'active:bg-accent' },
      true: {
        count: 'bg-primary-foreground',
        countLabel: 'text-primary',
        tab: 'bg-primary',
        tabLabel: 'text-primary-foreground',
      },
    },
  },
});

const styles = tabs();

// Separate contexts, each holding a value that is already stable.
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
  const active = use(TabActiveContext);

  return (
    <View className={styles.count({ active, className })} {...props}>
      <Text className={styles.countLabel({ active, className: labelClassName })}>{children}</Text>
    </View>
  );
}

/** Scrolls sideways when its tabs overflow. */
// shortcut: doesn't scroll an active tab past the edge into view, as the web does; add it when a strip outgrows a phone.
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
  // `value` stays out of the spread: a `View` has none.
  const [selected, setSelected] = useControllableState(
    value,
    defaultValue,
    onValueChange as ((value: string | undefined) => void) | undefined,
  );

  return (
    <TabsValueContext value={selected}>
      <TabsSelectContext value={setSelected}>
        <View {...props} />
      </TabsSelectContext>
    </TabsValueContext>
  );
}

function TabsTab({
  accessibilityState,
  children,
  className,
  labelClassName,
  value,
  ...props
}: TabsTabProps) {
  const select = use(TabsSelectContext);
  if (!select) throw new Error('Tabs.Tab must be inside Tabs.');

  const active = use(TabsValueContext) === value;
  const disabled = Boolean(props.disabled);

  return (
    <Pressable
      accessibilityState={{ ...accessibilityState, disabled, selected: active }}
      aria-disabled={disabled}
      aria-selected={active}
      className={styles.tab({ active, className })}
      hitSlop={tabHitSlop}
      onPress={() => {
        if (!active) select(value);
      }}
      role="tab"
      {...props}
    >
      <TabActiveContext value={active}>
        {Children.map(children, (child) =>
          typeof child === 'string' || typeof child === 'number' ? (
            <Text className={styles.tabLabel({ active, className: labelClassName })}>{child}</Text>
          ) : isValidElement(child) ? (
            child
          ) : null,
        )}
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

export { Tabs, TabsCount, TabsList, TabsPanel, TabsTab };
