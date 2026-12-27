import {
  CheckboxItem,
  Content,
  Group,
  Item,
  ItemIndicator,
  Label,
  Overlay,
  Portal,
  type PortalProps,
  RadioGroup,
  RadioItem,
  Root,
  Separator,
  Sub,
  SubContent,
  SubTrigger,
  Trigger,
  useSubContext,
} from '@rn-primitives/dropdown-menu';
import { type ReactNode, type Ref, use } from 'react';
import { Platform, View } from 'react-native';

import { composeRefs } from '../lib/compose-refs';
import { tv } from '../lib/tv';
import { Button, type ButtonProps } from './Button';
import { DialogPopup, usePopupProgress } from './helpers/DialogMotion';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { labelText } from './helpers/labelText';
import { type OpenableRef, type OpenProps, OpenStateContext, useOpenState } from './helpers/open';
import { popup } from './helpers/popup';
import { PortalHostNameContext } from './helpers/portal';
import { useControllableState } from './helpers/useControllableState';
import { Text, type TextProps } from './Text';

const menu = tv({
  slots: {
    // Drawn like `Checkbox`'s: the bottom and right borders of a rotated box. Right-to-left swaps
    // the side borders but not the rotation, so the box stays `ltr`.
    check: [
      'border-foreground -mt-px h-[9px] w-[5px] rotate-45 [direction:ltr]',
      'border-r-[1.5px] border-b-[1.5px]',
    ],
    chevron: 'border-muted-foreground ms-auto size-1.5 border-e-[1.5px] border-b-[1.5px]',
    content: [
      popup.surface,
      'min-w-36 p-1',
      'web:max-h-(--radix-dropdown-menu-content-available-height) web:overflow-y-auto',
    ],
    groupLabel: 'text-muted-foreground font-sans px-2 py-1.5 text-xs font-medium',
    icon: 'size-4 shrink-0',
    indicator: 'absolute inset-e-2 size-4 items-center justify-center',
    // 32pt rows, as on the web: the exception to the 44pt target (AGENTS.md, Touch targets).
    item: [
      'flex-row items-center gap-2 rounded-sm px-2 py-1.5',
      'active:bg-accent disabled:opacity-50',
    ],
    label: 'text-foreground shrink font-sans text-sm font-medium',
    // Native only: catches the presses outside the menu. On the web, Radix does.
    overlay: 'native:absolute native:inset-0',
    radioDot: 'bg-foreground size-2 rounded-full',
    separator: 'bg-border/50 -mx-1 my-1 h-px',
    shortcut: 'ms-auto text-xs font-medium tracking-widest',
    // On native, the submenu opens in place, under its trigger.
    subContent: 'ps-4',
  },
  variants: {
    checkable: { true: { item: 'pe-8' } },
    open: {
      false: { chevron: '-rotate-45 rtl:rotate-45' },
      true: { chevron: 'rotate-45 rtl:-rotate-45' },
    },
    variant: {
      default: { icon: 'text-muted-foreground' },
      destructive: {
        item: 'active:bg-destructive/10 dark:active:bg-destructive/20',
        label: 'text-destructive',
      },
    },
  },
});

const styles = menu();

export type MenuCheckboxItemProps = Omit<
  React.ComponentProps<typeof CheckboxItem>,
  'asChild' | 'checked' | 'children' | 'closeOnPress' | 'onCheckedChange'
> & {
  checked?: boolean;
  children?: ReactNode;
  /** Closes the menu once the item is pressed. Defaults to `false`, as on the web. */
  closeOnPress?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

export type MenuContentProps = Omit<
  React.ComponentProps<typeof Content>,
  'asChild' | 'children' | 'forceMount'
> & {
  children?: ReactNode;
  /** Where the menu renders: `hostName`, the `PortalHost` to render in; `container`, on the web. */
  portalProps?: Omit<PortalProps, 'children'>;
};

export type MenuGroupLabelProps = Omit<React.ComponentProps<typeof Label>, 'asChild'>;
export type MenuGroupProps = Omit<React.ComponentProps<typeof Group>, 'asChild'>;
export type MenuIconProps = IconProps;
export type MenuItemProps = Omit<React.ComponentProps<typeof Item>, 'asChild' | 'children'> & {
  children?: ReactNode;
  variant?: 'default' | 'destructive';
};
export type MenuProps = Omit<React.ComponentProps<typeof Root>, 'asChild' | 'onOpenChange'> &
  OpenProps;

export type MenuRadioGroupProps = Omit<
  React.ComponentProps<typeof RadioGroup>,
  'asChild' | 'onValueChange' | 'value'
> & {
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  value?: string;
};

export type MenuRadioItemProps = Omit<
  React.ComponentProps<typeof RadioItem>,
  'asChild' | 'children' | 'closeOnPress'
> & {
  children?: ReactNode;
  /** Closes the menu once the item is pressed. Defaults to `false`, as on the web. */
  closeOnPress?: boolean;
};

export type MenuSeparatorProps = Omit<React.ComponentProps<typeof Separator>, 'asChild'>;
export type MenuShortcutProps = Omit<TextProps, 'tone'>;
export type MenuSubContentProps = Omit<
  React.ComponentProps<typeof SubContent>,
  'asChild' | 'forceMount'
>;
export type MenuSubProps = Omit<React.ComponentProps<typeof Sub>, 'asChild'>;
export type MenuSubTriggerProps = Omit<
  React.ComponentProps<typeof SubTrigger>,
  'asChild' | 'children'
> & { children?: ReactNode };
export type MenuTriggerProps = ButtonProps;

function MenuCheckboxItem({
  checked,
  children,
  className,
  closeOnPress = false,
  defaultChecked = false,
  onCheckedChange,
  ...props
}: MenuCheckboxItemProps) {
  const [isChecked, setChecked] = useControllableState(checked, defaultChecked, onCheckedChange);

  return (
    <CheckboxItem
      checked={isChecked}
      className={styles.item({ checkable: true, className })}
      closeOnPress={closeOnPress}
      onCheckedChange={setChecked}
      {...props}
    >
      <MenuItemLabel>{children}</MenuItemLabel>
      <View className={styles.indicator()}>
        <ItemIndicator>
          <View className={styles.check()} />
        </ItemIndicator>
      </View>
    </CheckboxItem>
  );
}

function MenuContent({
  align = 'start',
  children,
  className,
  portalProps,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: MenuContentProps) {
  const hostName = use(PortalHostNameContext);
  const progress = usePopupProgress();

  return (
    <Portal hostName={hostName} {...portalProps}>
      <Overlay className={styles.overlay()}>
        <Content
          align={align}
          // Keeps the menu 8pt from the screen's edges.
          insets={{ bottom: 8, left: 8, right: 8, top: 8 }}
          side={side}
          sideOffset={sideOffset}
          {...props}
        >
          <DialogPopup className={styles.content({ className })} progress={progress} side={side}>
            {children}
          </DialogPopup>
        </Content>
      </Overlay>
    </Portal>
  );
}

function MenuGroup(props: MenuGroupProps) {
  return <Group {...props} />;
}

function MenuGroupLabel({ className, ...props }: MenuGroupLabelProps) {
  return <Label className={styles.groupLabel({ className })} {...props} />;
}

function MenuItem({ children, className, variant = 'default', ...props }: MenuItemProps) {
  return (
    <Item className={styles.item({ className, variant })} {...props}>
      <MenuItemLabel variant={variant}>{children}</MenuItemLabel>
    </Item>
  );
}

/** The text and icons of a row. As on the web, a checkable row's icons aren't muted. */
function MenuItemLabel({ children, variant }: Pick<MenuItemProps, 'children' | 'variant'>) {
  const label = styles.label({ variant });

  return (
    <IconLook icon={styles.icon({ variant })} label={label}>
      {labelText(children, label)}
    </IconLook>
  );
}

function MenuRadioGroup({ defaultValue, onValueChange, value, ...props }: MenuRadioGroupProps) {
  const [currentValue, setValue] = useControllableState(value, defaultValue ?? '', onValueChange);

  return <RadioGroup onValueChange={setValue} value={currentValue} {...props} />;
}

function MenuRadioItem({
  children,
  className,
  closeOnPress = false,
  ...props
}: MenuRadioItemProps) {
  return (
    <RadioItem
      className={styles.item({ checkable: true, className })}
      closeOnPress={closeOnPress}
      {...props}
    >
      <MenuItemLabel>{children}</MenuItemLabel>
      <View className={styles.indicator()}>
        <ItemIndicator>
          <View className={styles.radioDot()} />
        </ItemIndicator>
      </View>
    </RadioItem>
  );
}

function MenuRoot({ defaultOpen, onOpenChange, open, ...props }: MenuProps) {
  const state = useOpenState({ defaultOpen, onOpenChange, open });

  return (
    <OpenStateContext value={state}>
      <Root onOpenChange={state.onOpenChange} {...props} />
    </OpenStateContext>
  );
}

function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return <Separator className={styles.separator({ className })} {...props} />;
}

function MenuShortcut({ className, ...props }: MenuShortcutProps) {
  return <Text className={styles.shortcut({ className })} tone="muted" {...props} />;
}

function MenuSub(props: MenuSubProps) {
  return <Sub {...props} />;
}

function MenuSubContent({ className, ...props }: MenuSubContentProps) {
  return (
    <SubContent
      // On the web, the submenu is a popup beside its trigger.
      className={
        Platform.OS === 'web' ? styles.content({ className }) : styles.subContent({ className })
      }
      {...props}
    />
  );
}

function MenuSubTrigger({ children, className, ...props }: MenuSubTriggerProps) {
  const { open } = useSubContext();

  return (
    <SubTrigger className={styles.item({ className })} {...props}>
      <MenuItemLabel variant="default">{children}</MenuItemLabel>
      <View className={styles.chevron({ open: Platform.OS !== 'web' && open })} />
    </SubTrigger>
  );
}

function MenuTrigger({ ref, ...props }: MenuTriggerProps) {
  const triggerRef = use(OpenStateContext)?.triggerRef;

  return (
    <Trigger asChild ref={composeRefs(triggerRef, ref as Ref<OpenableRef>)}>
      <Button {...props} />
    </Trigger>
  );
}

/** A list of actions that opens from a button. */
const Menu = Object.assign(MenuRoot, {
  CheckboxItem: MenuCheckboxItem,
  Content: MenuContent,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Icon,
  Item: MenuItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Separator: MenuSeparator,
  Shortcut: MenuShortcut,
  Sub: MenuSub,
  SubContent: MenuSubContent,
  SubTrigger: MenuSubTrigger,
  Trigger: MenuTrigger,
});

export { Menu };
