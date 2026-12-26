import { Portal } from '@rn-primitives/portal';
import {
  createContext,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useId,
  useRef,
} from 'react';
import {
  AccessibilityInfo,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  View,
  type ViewInstance,
} from 'react-native';

import { tv } from '../../lib/tv';
import { Button } from '../Button';
import { AnchoredPopup } from '../helpers/AnchoredPopup';
import { CloseIcon } from '../helpers/CloseIcon';
import { joinText, labelText } from '../helpers/labelText';
import { type OpenProps } from '../helpers/open';
import { PortalHostNameContext } from '../helpers/portal';
import { useControllableState } from '../helpers/useControllableState';
import { Text, type TextProps } from '../Text';
import { Input, type InputProps } from './Input';

const autocomplete = tv({
  slots: {
    clear: 'absolute inset-e-1',
    content: ['bg-popover border-border shrink overflow-hidden rounded-lg border', 'shadow-lg'],
    empty: 'px-3 py-6 text-center text-sm',
    groupLabel: 'text-muted-foreground px-2 py-1.5 text-xs font-medium',
    input: '',
    inputGroup: 'w-full justify-center',
    // 32pt rows, as in `Menu`: the exception to the 44pt target (AGENTS.md, Touch targets).
    item: [
      'flex-row items-center gap-2 rounded-sm px-2 py-1.5',
      'active:bg-accent disabled:opacity-50',
    ],
    itemLabel: 'text-foreground shrink font-sans text-sm font-medium',
    list: 'shrink grow-0',
    listContent: 'p-1',
    separator: 'bg-border/50 -mx-1 my-1 h-px',
    status: 'px-3 py-2 text-sm',
  },
  variants: {
    showClear: {
      true: { input: 'pe-8' },
    },
  },
});

const styles = autocomplete();

type AutocompleteContextValue = {
  anchorRef: RefObject<null | ViewInstance>;
  disabled: boolean;
  isOpen: boolean;
  /** The items that match the text: groups, or items. */
  matches: readonly unknown[];
  setOpen: (open: boolean) => void;
  setText: (text: string) => void;
  text: string;
  toText: (item: unknown) => string;
};

/** A group of `items`, with whatever the app labels it by. */
type AutocompleteGroupItems<Item> = { [key: string]: unknown; items: readonly Item[] };

type ItemObject = Partial<Record<'label' | 'value', number | string>>;

const AutocompleteContext = createContext<AutocompleteContextValue | null>(null);

const NO_ITEMS: readonly unknown[] = [];

/** The items of the group around a `Collection`. */
const GroupItemsContext = createContext(NO_ITEMS);

export type AutocompleteCollectionProps = {
  // An item of the app's, as on the web, where the collection doesn't know its type either.
  // oxlint-disable-next-line typescript/no-explicit-any
  children: (item: any, index: number) => ReactNode;
};
export type AutocompleteContentProps = Omit<React.ComponentProps<typeof View>, 'style'> & {
  /** Where the suggestions render: `hostName`, the `PortalHost` to render in. */
  portalProps?: { hostName?: string };
};
export type AutocompleteEmptyProps = Omit<TextProps, 'tone' | 'variant'>;
export type AutocompleteGroupLabelProps = Omit<TextProps, 'tone' | 'variant'>;
export type AutocompleteGroupProps = React.ComponentProps<typeof View> & {
  /** The items its `Collection` draws. */
  items?: readonly unknown[];
};
export type AutocompleteInputProps = Omit<InputProps, 'defaultValue' | 'size' | 'value'> & {
  /** Accessible name of the clear button. Defaults to `"Clear"`. */
  clearLabel?: string;
  /** Renders a button that empties the input. Defaults to `false`. */
  showClear?: boolean;
  size?: 'lg' | 'md';
};
export type AutocompleteItemProps = Omit<React.ComponentProps<typeof Pressable>, 'children'> & {
  children?: ReactNode;
  /** The item its press writes in the input. */
  value: unknown;
};
export type AutocompleteListProps = Omit<React.ComponentProps<typeof ScrollView>, 'children'> & {
  children: AutocompleteCollectionProps['children'] | ReactNode;
};
export type AutocompleteProps<Item> = OpenProps & {
  children?: ReactNode;
  defaultValue?: string;
  disabled?: boolean;
  /**
   * Whether an item matches the text. Defaults to a search in its text that ignores case and
   * accents. `null` shows every item, for a list the app filters.
   */
  filter?: ((item: Item, query: string) => boolean) | null;
  /** The suggestions: items, or groups that hold their own `items`. */
  items?: readonly AutocompleteGroupItems<Item>[] | readonly Item[];
  /** An item's text. Defaults to the item, or its `label`. */
  itemToStringValue?: (item: Item) => string;
  /** Called with the text when the user types, clears it or picks a suggestion. */
  onValueChange?: (value: string) => void;
  value?: string;
};
export type AutocompleteSeparatorProps = React.ComponentProps<typeof View>;
export type AutocompleteStatusProps = Omit<TextProps, 'tone' | 'variant'>;

function AutocompleteCollection({ children }: AutocompleteCollectionProps) {
  const items = use(GroupItemsContext);

  return items.map(children);
}

function AutocompleteContent({
  children,
  className,
  portalProps,
  ...props
}: AutocompleteContentProps) {
  const context = useAutocomplete('Content');
  const hostName = use(PortalHostNameContext);
  const name = useId();

  if (!context.isOpen) return null;

  return (
    <Portal hostName={hostName} name={name} {...portalProps}>
      {/* Again: the portal renders in its host, out of the root's reach. */}
      <AutocompleteContext key={name} value={context}>
        <AnchoredPopup
          anchorRef={context.anchorRef}
          className={styles.content({ className })}
          {...props}
        >
          {children}
        </AnchoredPopup>
      </AutocompleteContext>
    </Portal>
  );
}

function AutocompleteEmpty({ children, className, ...props }: AutocompleteEmptyProps) {
  const { matches } = useAutocomplete('Empty');

  if (matches.length > 0) return null;

  return (
    <LiveText className={styles.empty({ className })} {...props}>
      {children}
    </LiveText>
  );
}

function AutocompleteGroup({ items = NO_ITEMS, ...props }: AutocompleteGroupProps) {
  return (
    <GroupItemsContext value={items}>
      <View role="group" {...props} />
    </GroupItemsContext>
  );
}

function AutocompleteGroupLabel({ className, ...props }: AutocompleteGroupLabelProps) {
  return <Text className={styles.groupLabel({ className })} {...props} />;
}

function AutocompleteInput({
  className,
  clearLabel = 'Clear',
  disabled,
  onBlur,
  onChangeText,
  onFocus,
  onPress,
  showClear = false,
  size = 'md',
  ...props
}: AutocompleteInputProps) {
  const context = useAutocomplete('Input');
  const { isOpen, setOpen, setText, text } = context;
  const isDisabled = disabled || context.disabled;

  return (
    <View className={styles.inputGroup({ className })} ref={context.anchorRef}>
      <Input
        aria-expanded={isOpen}
        autoCorrect={false}
        className={styles.input({ showClear })}
        disabled={isDisabled}
        onBlur={(event) => {
          setOpen(false);
          onBlur?.(event);
        }}
        onChangeText={(next) => {
          setText(next);
          setOpen(true);
          onChangeText?.(next);
        }}
        onFocus={(event) => {
          // react-native-web's input has no `onPress`.
          if (Platform.OS === 'web') setOpen(true);
          onFocus?.(event);
        }}
        // Not on focus: a failed submit focuses the input, and the list would cover its error.
        onPress={(event) => {
          setOpen(true);
          onPress?.(event);
        }}
        role="combobox"
        size={size}
        value={text}
        {...props}
      />
      {showClear && text && !isDisabled ? (
        <Button
          accessibilityLabel={clearLabel}
          className={styles.clear()}
          onPress={() => {
            setText('');
            onChangeText?.('');
          }}
          size="icon-xs"
          variant="ghost"
        >
          {/* In a `View`, so the button doesn't dim it like its icons. */}
          <View>
            <CloseIcon muted />
          </View>
        </Button>
      ) : null}
    </View>
  );
}

function AutocompleteItem({
  children,
  className,
  onPress,
  value,
  ...props
}: AutocompleteItemProps) {
  const { setOpen, setText, toText } = useAutocomplete('Item');

  return (
    <Pressable
      className={styles.item({ className })}
      onPress={(event) => {
        setText(toText(value));
        setOpen(false);
        onPress?.(event);
      }}
      // iOS and Android read no option role: a button says it can be pressed.
      role="button"
      {...props}
    >
      {labelText(children, styles.itemLabel())}
    </Pressable>
  );
}

function AutocompleteList({
  children,
  className,
  contentContainerClassName,
  ...props
}: AutocompleteListProps) {
  const { matches } = useAutocomplete('List');

  if (matches.length === 0) return null;

  return (
    <ScrollView
      className={styles.list({ className })}
      contentContainerClassName={styles.listContent({ className: contentContainerClassName })}
      // Any press in the list keeps the keyboard up, a group label's too.
      keyboardShouldPersistTaps="always"
      role="list"
      {...props}
    >
      {typeof children === 'function' ? matches.map(children) : children}
    </ScrollView>
  );
}

function AutocompleteRoot<Item>({ children, ...props }: AutocompleteProps<Item>) {
  const context = useAutocompleteState(props);

  return (
    <AutocompleteContext value={context}>
      {children}
      {/* Android's back button hides the keyboard and leaves the input focused. */}
      {context.isOpen ? <CloseWithKeyboard onClose={() => context.setOpen(false)} /> : null}
    </AutocompleteContext>
  );
}

function AutocompleteSeparator({ className, ...props }: AutocompleteSeparatorProps) {
  return <View className={styles.separator({ className })} role="separator" {...props} />;
}

function AutocompleteStatus({ children, className, ...props }: AutocompleteStatusProps) {
  return (
    <LiveText className={styles.status({ className })} {...props}>
      {children}
    </LiveText>
  );
}

function CloseWithKeyboard({ onClose }: { onClose: () => void }) {
  const close = useRef(onClose);

  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    const hidden = Keyboard.addListener('keyboardDidHide', () => close.current());

    return () => hidden.remove();
  }, []);

  return null;
}

function itemText(item: unknown) {
  const text =
    item && typeof item === 'object'
      ? ((item as ItemObject).label ?? (item as ItemObject).value)
      : (item as ItemObject['value']);

  return String(text ?? '');
}

/** Text that is read out when it shows or changes, as the web's live regions. */
function LiveText({ children, ...props }: TextProps) {
  const announcement = joinText(children)
    .filter((child) => typeof child === 'string')
    .join(' ');

  useEffect(() => {
    // iOS has no live regions. Queued, or VoiceOver drops it for the key just typed.
    if (Platform.OS === 'ios' && announcement) {
      AccessibilityInfo.announceForAccessibilityWithOptions(announcement, { queue: true });
    }
  }, [announcement]);

  return (
    <Text aria-live="polite" tone="muted" {...props}>
      {children}
    </Text>
  );
}

function matchItems<Item>(
  items: NonNullable<AutocompleteProps<Item>['items']>,
  query: string,
  filter: AutocompleteProps<Item>['filter'],
  toText: (item: unknown) => string,
): readonly unknown[] {
  if (filter === null) return items;

  const search = simplify(query);
  const isMatch = (item: unknown) =>
    filter ? filter(item as Item, query) : simplify(toText(item)).includes(search);

  if (!Array.isArray((items[0] as AutocompleteGroupItems<Item> | undefined)?.items))
    return items.filter(isMatch);

  return (items as readonly AutocompleteGroupItems<Item>[])
    .map((group) => ({ ...group, items: group.items.filter(isMatch) }))
    .filter((group) => group.items.length > 0);
}

/** Without case or accents, so "creme" finds "Crème". */
function simplify(text: string) {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

function useAutocomplete(part: string) {
  const context = use(AutocompleteContext);
  if (!context) throw new Error(`Autocomplete.${part} must be inside an Autocomplete.`);
  return context;
}

function useAutocompleteState<Item>({
  defaultOpen = false,
  defaultValue = '',
  disabled = false,
  filter,
  items = [],
  itemToStringValue,
  onOpenChange,
  onValueChange,
  ...props
}: Omit<AutocompleteProps<Item>, 'children'>): AutocompleteContextValue {
  const [isOpen, setIsOpen] = useControllableState(props.open, defaultOpen, onOpenChange);
  const [text, setText] = useControllableState(props.value, defaultValue, onValueChange);
  const anchorRef = useRef<ViewInstance>(null);
  const toText = (item: unknown) =>
    itemToStringValue ? itemToStringValue(item as Item) : itemText(item);

  return {
    anchorRef,
    disabled,
    isOpen: isOpen && !disabled,
    matches: matchItems(items, text.trim(), filter, toText),
    setOpen: (next) => {
      if (next !== isOpen) setIsOpen(next);
    },
    setText,
    text,
    toText,
  };
}

/** A text input that suggests items as the user types. Its value is the text, listed or not. */
const Autocomplete = Object.assign(AutocompleteRoot, {
  Collection: AutocompleteCollection,
  Content: AutocompleteContent,
  Empty: AutocompleteEmpty,
  Group: AutocompleteGroup,
  GroupLabel: AutocompleteGroupLabel,
  Input: AutocompleteInput,
  Item: AutocompleteItem,
  List: AutocompleteList,
  Separator: AutocompleteSeparator,
  Status: AutocompleteStatus,
});

export { Autocomplete };
