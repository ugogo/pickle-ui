'use client';

import { type Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import * as React from 'react';

/**
 * The create option of a `Combobox` with `onCreate`: an item added after the
 * list while the typed text matches none, and resolved through `onCreate`
 * when picked. Implementation of `Combobox`; not part of the public API.
 */

type ComboboxCreateGroup = {
  [CREATE_ITEM]: true;
  items: [ComboboxCreateItem];
  value: string;
};

type ComboboxCreateItem = {
  [CREATE_ITEM]: true;
  label: string;
  value: string;
};

type ComboboxCreateOptions<Value, Multiple extends boolean | undefined> = Pick<
  RootProps<Value, Multiple>,
  | 'defaultInputValue'
  | 'defaultValue'
  | 'filter'
  | 'inputValue'
  | 'isItemEqualToValue'
  | 'items'
  | 'itemToStringLabel'
  | 'itemToStringValue'
  | 'multiple'
  | 'onInputValueChange'
  | 'onValueChange'
  | 'value'
> & {
  onCreate: (inputValue: string) => undefined | Value;
};

type RootProps<Value, Multiple extends boolean | undefined> = ComboboxPrimitive.Root.Props<
  Value,
  Multiple
>;

const CREATE_ITEM = Symbol('pickle-ui.combobox.create');
// Stable fallback so an unset multiple value keeps the same identity.
const EMPTY_VALUE: never[] = [];

// Mirrors Base UI's label resolution so the create option only appears when
// the typed text matches no existing item.
function getItemLabel(item: unknown, itemToStringLabel?: (item: never) => string): string {
  if (itemToStringLabel && item != null) {
    return itemToStringLabel(item as never) ?? '';
  }

  if (item && typeof item === 'object') {
    if ('label' in item && item.label != null) {
      // eslint-disable-next-line typescript/no-base-to-string -- an item's label is a string or a number
      return String(item.label);
    }

    if ('value' in item) {
      return String(item.value);
    }
  }

  // eslint-disable-next-line typescript/no-base-to-string -- a primitive item, or an object without label or value
  return item == null ? '' : String(item);
}

function hasItemLabel(
  items: readonly unknown[],
  query: string,
  itemToStringLabel?: (item: never) => string,
) {
  const normalizedQuery = query.toLocaleLowerCase();
  const flatItems = isGroupedItems(items) ? items.flatMap((group) => group.items) : items;

  return flatItems.some(
    (item) => getItemLabel(item, itemToStringLabel).trim().toLocaleLowerCase() === normalizedQuery,
  );
}

function isCreateGroup(item: unknown): item is ComboboxCreateGroup {
  return isCreateMarked(item) && 'items' in item;
}

function isCreateItem(item: unknown): item is ComboboxCreateItem {
  return isCreateMarked(item) && !('items' in item);
}

function isCreateMarked(item: unknown): item is object {
  return typeof item === 'object' && item !== null && CREATE_ITEM in item;
}

function isGroupedItems(
  items: readonly unknown[],
): items is readonly { items: readonly unknown[] }[] {
  const [first] = items;

  return typeof first === 'object' && first !== null && 'items' in first;
}

/**
 * The `Combobox` root props that carry the create option: `items` with the
 * option added, a value that never holds it, and the item callbacks taught
 * to read it. Spread them after the root's own props.
 */
function useComboboxCreate<Value, Multiple extends boolean | undefined = false>({
  defaultInputValue,
  defaultValue,
  filter,
  inputValue,
  isItemEqualToValue,
  items,
  itemToStringLabel,
  itemToStringValue,
  multiple,
  onCreate,
  onInputValueChange,
  onValueChange,
  value: valueProp,
}: ComboboxCreateOptions<Value, Multiple>) {
  type Props = RootProps<Value, Multiple>;

  const [uncontrolledInputValue, setUncontrolledInputValue] = React.useState(
    String(defaultInputValue ?? ''),
  );

  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const query = String(inputValue ?? uncontrolledInputValue).trim();

  const value =
    valueProp !== undefined ? valueProp : (uncontrolledValue ?? (multiple ? EMPTY_VALUE : null));

  const itemsWithCreate = React.useMemo(
    () => withCreateItem(items, query, itemToStringLabel),
    [items, itemToStringLabel, query],
  );

  const resolveCreated = (item: unknown): unknown[] => {
    if (!isCreateItem(item)) {
      return [item];
    }

    const created = onCreate(item.label);

    return created === undefined ? [] : [created];
  };

  const handleValueChange: Props['onValueChange'] = (nextValue, eventDetails) => {
    let resolvedValue: unknown = nextValue;

    if (Array.isArray(nextValue)) {
      resolvedValue = nextValue.flatMap(resolveCreated);
    } else if (isCreateItem(nextValue)) {
      const [created] = resolveCreated(nextValue);

      if (created === undefined) {
        return;
      }

      resolvedValue = created;
    }

    const typedValue = resolvedValue as Parameters<NonNullable<Props['onValueChange']>>[0];

    setUncontrolledValue(typedValue);
    onValueChange?.(typedValue, eventDetails);
  };

  const handleInputValueChange: Props['onInputValueChange'] = (nextInputValue, eventDetails) => {
    setUncontrolledInputValue(nextInputValue);
    onInputValueChange?.(nextInputValue, eventDetails);
  };

  return {
    // The value is always controlled here, so the root gets no default.
    defaultValue: undefined,
    filter:
      filter &&
      ((item, filterQuery, toLabel) => isCreateItem(item) || filter(item, filterQuery, toLabel)),
    isItemEqualToValue:
      isItemEqualToValue &&
      ((item, selected) =>
        isCreateItem(item) || isCreateItem(selected)
          ? Object.is(item, selected)
          : isItemEqualToValue(item, selected)),
    items: itemsWithCreate,
    itemToStringLabel:
      itemToStringLabel && ((item) => (isCreateItem(item) ? item.label : itemToStringLabel(item))),
    itemToStringValue:
      itemToStringValue && ((item) => (isCreateItem(item) ? item.value : itemToStringValue(item))),
    onInputValueChange: handleInputValueChange,
    onValueChange: handleValueChange,
    value: value as Props['value'],
  } satisfies Partial<Props>;
}

/**
 * `items` with the create option after them, or `items` as given while the
 * query is empty or is already an item's label.
 */
function withCreateItem<Items>(
  items: Items,
  query: string,
  itemToStringLabel?: (item: never) => string,
) {
  // shortcut: a createItems() collection is opaque, so it gets no create
  // item; support it if consumers pass one to a creatable Combobox.
  if (!Array.isArray(items) || !query || hasItemLabel(items, query, itemToStringLabel)) {
    return items;
  }

  const createItem: ComboboxCreateItem = {
    [CREATE_ITEM]: true,
    label: query,
    value: `${CREATE_ITEM.description}:${query}`,
  };

  if (isGroupedItems(items)) {
    const createGroup: ComboboxCreateGroup = {
      [CREATE_ITEM]: true,
      items: [createItem],
      value: CREATE_ITEM.description ?? '',
    };

    return [...items, createGroup] as Items;
  }

  return [...items, createItem] as Items;
}

export { isCreateGroup, isCreateItem, useComboboxCreate, withCreateItem };
export type { ComboboxCreateItem };
