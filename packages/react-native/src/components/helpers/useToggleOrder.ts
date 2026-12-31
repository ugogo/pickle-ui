import { createContext, use, useCallback, useId, useLayoutEffect, useMemo, useState } from 'react';

export type ToggleOrder = {
  /** Counts a toggle in at its place among the group's children, until the returned cleanup runs. */
  join: (id: string, index: number) => () => void;
  /** The ids of the toggles on screen, in order. */
  order: string[];
};

/** Which child of its group a toggle is in. */
export const ToggleIndexContext = createContext(0);

/** Which sides of a toggle join another one. Only an `outline` group has borders to share. */
export function useToggleNeighbors(group: null | (ToggleOrder & { variant: string })) {
  const id = useId();
  const index = use(ToggleIndexContext);
  const join = group?.join;

  // Before the paint, so the corners never show otherwise.
  useLayoutEffect(() => join?.(id, index), [id, index, join]);

  if (group?.variant !== 'outline') return { joinsNext: false, joinsPrevious: false };

  const position = group.order.indexOf(id);

  return {
    joinsNext: position !== -1 && position < group.order.length - 1,
    joinsPrevious: position > 0,
  };
}

/**
 * The order of a group's toggles. They count themselves in: from its children, a group can't tell
 * which ones render a toggle, and native has no DOM to ask.
 */
export function useToggleOrder(): ToggleOrder {
  const [indexes, setIndexes] = useState<Record<string, number>>({});

  const join = useCallback((id: string, index: number) => {
    setIndexes((current) => ({ ...current, [id]: index }));

    return () => {
      setIndexes((current) =>
        Object.fromEntries(Object.entries(current).filter(([joined]) => joined !== id)),
      );
    };
  }, []);

  const order = useMemo(
    () => Object.keys(indexes).sort((a, b) => indexes[a] - indexes[b]),
    [indexes],
  );

  return { join, order };
}
