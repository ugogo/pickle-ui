import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { isCreateGroup, isCreateItem, useComboboxCreate, withCreateItem } from './ComboboxCreate';

type Fruit = { label: string; value: string };

const FRUITS: Fruit[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
];

const details = {} as never;

/** The last of `items`, typed loosely: the create option is not a `Fruit`. */
function last(items: unknown): undefined | { items?: unknown[]; label?: string } {
  return Array.isArray(items) ? items[items.length - 1] : undefined;
}

describe('withCreateItem', () => {
  it('returns the items as given while the query is empty', () => {
    expect(withCreateItem(FRUITS, '')).toBe(FRUITS);
  });

  it('returns the items as given when the query is already a label, whatever its case', () => {
    expect(withCreateItem(FRUITS, 'bANANA')).toBe(FRUITS);
    expect(withCreateItem(['Kiwi '], 'kiwi')).toEqual(['Kiwi ']);
  });

  it('reads labels through itemToStringLabel', () => {
    const toLabel = (fruit: Fruit) => fruit.value.toUpperCase();

    expect(withCreateItem(FRUITS, 'APPLE', toLabel)).toBe(FRUITS);
    expect(withCreateItem(FRUITS, 'Apple pie', toLabel)).toHaveLength(3);
  });

  it('adds the create item after a flat list', () => {
    const items = withCreateItem(FRUITS, 'Kiwi');
    const created = last(items);

    expect(items.slice(0, 2)).toEqual(FRUITS);
    expect(isCreateItem(created)).toBe(true);
    expect(created).toMatchObject({ label: 'Kiwi' });
  });

  it('adds the create item in a group of its own after grouped items', () => {
    const groups = [{ items: FRUITS, value: 'Fruits' }];
    const created = last(withCreateItem(groups, 'Kiwi'));

    expect(isCreateGroup(created)).toBe(true);
    expect(isCreateItem(created)).toBe(false);
    expect(created?.items).toHaveLength(1);
    expect(isCreateItem(created?.items?.[0])).toBe(true);
  });

  it('leaves a collection that is not an array alone', () => {
    const collection = { items: FRUITS };

    expect(withCreateItem(collection, 'Kiwi')).toBe(collection);
  });
});

describe('useComboboxCreate', () => {
  function createItemFor(query: string) {
    return last(withCreateItem(FRUITS, query));
  }

  it('offers the create option for the text typed in an uncontrolled input', () => {
    const { result } = renderHook(() => useComboboxCreate({ items: FRUITS, onCreate: vi.fn() }));

    expect(result.current.items).toBe(FRUITS);

    act(() => result.current.onInputValueChange?.(' Kiwi ', details));

    expect(last(result.current.items)).toMatchObject({ label: 'Kiwi' });
  });

  it('follows a controlled inputValue and still reports changes', () => {
    const onInputValueChange = vi.fn();

    const { result } = renderHook(() =>
      useComboboxCreate({
        inputValue: 'Kiwi',
        items: FRUITS,
        onCreate: vi.fn(),
        onInputValueChange,
      }),
    );

    act(() => result.current.onInputValueChange?.('Banana', details));

    expect(onInputValueChange).toHaveBeenCalledWith('Banana', details);
    expect(last(result.current.items)).toMatchObject({ label: 'Kiwi' });
  });

  it('selects what onCreate returns, never the create option', () => {
    const kiwi = { label: 'Kiwi', value: 'kiwi' };
    const onCreate = vi.fn(() => kiwi);
    const onValueChange = vi.fn();

    const { result } = renderHook(() =>
      useComboboxCreate<Fruit>({ items: FRUITS, onCreate, onValueChange }),
    );

    act(() => result.current.onValueChange?.(createItemFor('Kiwi') as never, details));

    expect(onCreate).toHaveBeenCalledWith('Kiwi');
    expect(onValueChange).toHaveBeenCalledWith(kiwi, details);
    expect(result.current.value).toBe(kiwi);
  });

  it('keeps the value when onCreate returns nothing', () => {
    const onValueChange = vi.fn();

    const { result } = renderHook(() =>
      useComboboxCreate<Fruit>({
        defaultValue: FRUITS[0],
        items: FRUITS,
        onCreate: () => undefined,
        onValueChange,
      }),
    );

    act(() => result.current.onValueChange?.(createItemFor('Kiwi') as never, details));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(result.current.value).toBe(FRUITS[0]);
  });

  it('drops a create option onCreate declined from a multiple value', () => {
    const onValueChange = vi.fn();

    const { result } = renderHook(() =>
      useComboboxCreate<Fruit, true>({
        items: FRUITS,
        multiple: true,
        onCreate: () => undefined,
        onValueChange,
      }),
    );

    expect(result.current.value).toEqual([]);

    act(() => result.current.onValueChange?.([FRUITS[0], createItemFor('Kiwi')] as never, details));

    expect(onValueChange).toHaveBeenCalledWith([FRUITS[0]], details);
    expect(result.current.value).toEqual([FRUITS[0]]);
  });

  it('follows a controlled value', () => {
    const { result } = renderHook(() =>
      useComboboxCreate<Fruit>({ items: FRUITS, onCreate: () => FRUITS[1], value: FRUITS[0] }),
    );

    act(() => result.current.onValueChange?.(createItemFor('Kiwi') as never, details));

    expect(result.current.value).toBe(FRUITS[0]);
  });

  it('answers for the create option before the item callbacks see it', () => {
    const filter = vi.fn(() => false);
    const isItemEqualToValue = vi.fn(() => true);
    const itemToStringLabel = vi.fn((fruit: Fruit) => fruit.label);
    const itemToStringValue = vi.fn((fruit: Fruit) => fruit.value);

    const { result } = renderHook(() =>
      useComboboxCreate<Fruit>({
        filter,
        isItemEqualToValue,
        items: FRUITS,
        itemToStringLabel,
        itemToStringValue,
        onCreate: vi.fn(),
      }),
    );

    const createItem = createItemFor('Kiwi') as never;
    const props = result.current;

    expect(props.filter?.(createItem, 'kiwi', itemToStringLabel)).toBe(true);
    expect(props.isItemEqualToValue?.(createItem, FRUITS[0])).toBe(false);
    expect(props.isItemEqualToValue?.(createItem, createItem)).toBe(true);
    expect(props.itemToStringLabel?.(createItem)).toBe('Kiwi');
    expect(props.itemToStringValue?.(createItem)).toContain('Kiwi');
    expect(filter).not.toHaveBeenCalled();
    expect(isItemEqualToValue).not.toHaveBeenCalled();

    expect(props.filter?.(FRUITS[0], 'kiwi', itemToStringLabel)).toBe(false);
    expect(props.itemToStringLabel?.(FRUITS[0])).toBe('Apple');
    expect(props.itemToStringValue?.(FRUITS[0])).toBe('apple');
  });

  it('leaves the item callbacks unset when the root has none', () => {
    const { result } = renderHook(() => useComboboxCreate({ items: FRUITS, onCreate: vi.fn() }));

    expect(result.current.filter).toBeUndefined();
    expect(result.current.isItemEqualToValue).toBeUndefined();
    expect(result.current.itemToStringLabel).toBeUndefined();
    expect(result.current.itemToStringValue).toBeUndefined();
  });
});
