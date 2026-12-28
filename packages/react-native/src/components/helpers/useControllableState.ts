import { useState } from 'react';

/**
 * State a component owns unless its parent controls it, like Base UI's
 * `checked` / `defaultChecked` / `onCheckedChange` trios: `value` wins when
 * defined, and every change is reported through `onChange`.
 */
export function useControllableState<T, Default extends T | undefined>(
  value: T | undefined,
  defaultValue: Default,
  onChange?: (value: T) => void,
) {
  const [uncontrolled, setUncontrolled] = useState<Default | T>(defaultValue);
  const isControlled = value !== undefined;

  function setValue(next: T) {
    if (!isControlled) setUncontrolled(next);
    onChange?.(next);
  }

  return [isControlled ? value : uncontrolled, setValue] as const;
}
