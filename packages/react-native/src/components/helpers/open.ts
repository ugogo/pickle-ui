import { createContext, type RefObject, useEffect, useRef, useState } from 'react';

import { useControllableState } from './use-controllable-state';
import { useLatestHandler } from './use-latest-handler';

/** A trigger of `@rn-primitives`, which opens and closes its overlay. */
export type OpenableRef = { close: () => void; open: () => void };

/** The props of a root that `@rn-primitives` leaves uncontrolled. */
export type OpenProps = {
  /** Whether the overlay is open when it first renders. */
  defaultOpen?: boolean;
  /** Called when the overlay opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Whether the overlay is open. Pair it with `onOpenChange`. */
  open?: boolean;
};

/**
 * The root's state for its parts: whether it is open, and its ref to the trigger, which the trigger
 * composes into its own.
 */
export const OpenStateContext = createContext<null | {
  open: boolean;
  triggerRef: RefObject<null | OpenableRef>;
}>(null);

/**
 * Gives `open` / `defaultOpen` / `onOpenChange` to an overlay of `@rn-primitives`,
 * which keeps its own state. The root follows that state through `onOpenChange`, reports only the
 * changes it didn't ask for, and opens or closes the overlay through its trigger to match `open`.
 */
export function useOpenState({ defaultOpen = false, onOpenChange, open }: OpenProps) {
  const triggerRef = useRef<null | OpenableRef>(null);
  const [isOpen, setOpen] = useControllableState(open, defaultOpen, onOpenChange);
  const [isShown, setShown] = useState(false);

  useEffect(() => {
    if (isOpen === isShown) return;
    if (isOpen) triggerRef.current?.open();
    else triggerRef.current?.close();
  }, [isOpen, isShown]);

  const handleOpenChange = useLatestHandler((next: boolean) => {
    setShown(next);
    if (next !== isOpen) setOpen(next);
  });

  return { onOpenChange: handleOpenChange, open: isOpen, triggerRef };
}
