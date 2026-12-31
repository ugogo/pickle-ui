// Fails the typecheck when a prop takes a name on one platform that it lacks on the other.
// `side` is left out: a native popover or menu has fewer sides than the web's.

import type * as Web from '../../react/src/index';
import type * as Native from '../src/index';

export type WebParity = [
  None<Differences<Web.AutocompleteInputProps, Native.AutocompleteInputProps, 'size'>>,
  None<Differences<Web.BadgeProps, Native.BadgeProps, 'size' | 'variant'>>,
  None<Differences<Web.ButtonProps, Native.ButtonProps, 'size' | 'variant'>>,
  None<Differences<Web.CheckboxProps, Native.CheckboxProps, 'size'>>,
  None<Differences<Web.AlertDialogContentProps, Native.AlertDialogContentProps, 'size'>>,
  None<Differences<Web.DialogContentProps, Native.DialogContentProps, 'size'>>,
  None<Differences<Web.FlexProps, Native.FlexProps, 'align' | 'direction' | 'justify' | 'wrap'>>,
  None<
    Differences<
      Web.GridProps,
      Native.GridProps,
      'align' | 'flow' | 'justify' | 'placeContent' | 'placeItems'
    >
  >,
  None<Differences<Web.InputGroupAddonProps, Native.InputGroupAddonProps, 'align'>>,
  None<Differences<Web.InputProps, Native.InputProps, 'size'>>,
  None<Differences<Web.MenuContentProps, Native.MenuContentProps, 'align'>>,
  None<Differences<Web.MenuItemProps, Native.MenuItemProps, 'variant'>>,
  None<Differences<Web.PopoverContentProps, Native.PopoverContentProps, 'align'>>,
  None<Differences<Web.RadioGroupItemProps, Native.RadioGroupItemProps, 'size'>>,
  None<Differences<Web.SeparatorProps, Native.SeparatorProps, 'orientation'>>,
  None<Differences<Web.TabsProps, Native.TabsProps, 'orientation'>>,
  None<Differences<Web.TextareaProps, Native.TextareaProps, 'size'>>,
  None<Differences<Web.TextProps, Native.TextProps, 'tone' | 'variant' | 'weight'>>,
  None<
    Differences<Web.ToggleGroupProps, Native.ToggleGroupProps, 'orientation' | 'size' | 'variant'>
  >,
  None<Differences<Web.ToggleProps, Native.ToggleProps, 'size' | 'variant'>>,
];

type Differences<WebProps, NativeProps, Prop extends keyof NativeProps & keyof WebProps> = {
  [Key in Prop]:
    | ([Extract<WebProps[Key], string>] extends [never] ? `no names: ${Key & string}` : never)
    | `native only: ${NamesOnlyIn<NativeProps[Key], WebProps[Key]>}`
    | `web only: ${NamesOnlyIn<WebProps[Key], NativeProps[Key]>}`;
}[Prop];

type NamesOnlyIn<Names, OtherNames> = Exclude<Extract<Names, string>, OtherNames>;

type None<Difference extends never> = Difference;
