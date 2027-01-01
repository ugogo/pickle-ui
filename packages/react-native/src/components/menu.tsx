import { menuStyles } from '@pickle-ui/core/styles/menu';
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
import { Platform, ScrollView, useWindowDimensions, View } from 'react-native';

import { cn } from '../lib/cn';
import { composeRefs } from '../lib/compose-refs';
import { tv } from '../lib/tv';
import { Button, type ButtonProps } from './button';
import { DialogPopup, usePopupProgress } from './helpers/dialog-motion';
import { Icon, IconLook, type IconProps } from './helpers/icon';
import { type OpenableRef, type OpenProps, OpenStateContext, useOpenState } from './helpers/open';
import { popup } from './helpers/popup';
import { PortalHostNameContext } from './helpers/portal';
import { useControllableState } from './helpers/use-controllable-state';
import { Text, type TextProps } from './text';

const menu = tv({
  extend: menuStyles,
  slots: {
    // Drawn like `Checkbox`'s: the bottom and right borders of a rotated box. Right-to-left swaps
    // the side borders but not the rotation, so the box stays `ltr`.
    check: [
      'border-foreground -mt-px h-2.25 w-1.25 rotate-45 [direction:ltr]',
      'border-r-[1.5px] border-b-[1.5px]',
    ],
    chevron: 'size-4 items-center justify-center',
    // The end and bottom borders of a rotated box, which sit past its center: the margins below
    // bring them back to the middle of `chevron`, as in the web's icon.
    chevronMark: 'border-muted-foreground size-1.5 border-e-[1.5px] border-b-[1.5px]',
    // On native, `MenuContent` scrolls instead.
    content: [
      popup.content(),
      'web:max-h-(--radix-dropdown-menu-content-available-height) web:overflow-y-auto',
    ],
    itemLabel: popup.itemLabel(),
    // Native only: catches the presses outside the menu. On the web, Radix does.
    overlay: 'native:absolute native:inset-0',
    // The web's icon draws its disc 6.7px wide.
    radioDot: 'bg-foreground size-1.75 rounded-full',
    // On native, the submenu opens in place, under its trigger.
    subContent: 'ps-4',
  },
  variants: {
    open: {
      false: { chevronMark: 'me-1 -rotate-45 rtl:rotate-45' },
      true: { chevronMark: 'mb-1 rotate-45 rtl:-rotate-45' },
    },
  },
});

const styles = menu();

// Keeps the menu 8pt from the screen's edges.
const SCREEN_INSETS = { bottom: 8, left: 8, right: 8, top: 8 };

export type MenuCheckboxItemProps = Omit<
  React.ComponentProps<typeof CheckboxItem>,
  'asChild' | 'checked' | 'children' | 'closeOnPress' | 'onCheckedChange'
> & {
  checked?: boolean;
  children?: ReactNode;
  classNames?: MenuItemClassNames;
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
  classNames?: MenuItemClassNames;
  variant?: 'default' | 'destructive';
};
export type MenuProps = Omit<React.ComponentProps<typeof Root>, 'asChild' | 'onOpenChange'> &
  OpenProps;
export type MenuRadioGroupProps<Value extends string = string> = Omit<
  React.ComponentProps<typeof RadioGroup>,
  'asChild' | 'onValueChange' | 'value'
> & {
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  value?: Value;
};

export type MenuRadioItemProps = Omit<
  React.ComponentProps<typeof RadioItem>,
  'asChild' | 'children' | 'closeOnPress'
> & {
  children?: ReactNode;
  classNames?: MenuItemClassNames;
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
> & { children?: ReactNode; classNames?: MenuItemClassNames };
export type MenuTriggerProps = ButtonProps;
type MenuItemClassNames = Partial<Record<'label', string>>;

function MenuCheckboxItem({
  checked,
  children,
  className,
  classNames,
  closeOnPress = false,
  defaultChecked = false,
  onCheckedChange,
  ...props
}: MenuCheckboxItemProps) {
  const [isChecked, setChecked] = useControllableState(checked, defaultChecked, onCheckedChange);

  return (
    <CheckboxItem
      checked={isChecked}
      className={cn(
        popup.item({ disabled: Boolean(props.disabled) }),
        styles.item({ checkable: true }),
        className,
      )}
      closeOnPress={closeOnPress}
      onCheckedChange={setChecked}
      {...props}
    >
      <MenuItemLabel className={classNames?.label}>{children}</MenuItemLabel>
      <View className={popup.indicator()}>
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
  insets = SCREEN_INSETS,
  portalProps,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: MenuContentProps) {
  const hostName = use(PortalHostNameContext);
  const progress = usePopupProgress();
  const { height: windowHeight } = useWindowDimensions();
  const isWeb = Platform.OS === 'web';
  const maxHeight = windowHeight - (insets.top ?? 0) - (insets.bottom ?? 0);

  return (
    <Portal hostName={hostName} {...portalProps}>
      <Overlay className={styles.overlay()}>
        <Content align={align} insets={insets} side={side} sideOffset={sideOffset} {...props}>
          <DialogPopup
            className={cn(styles.content(), className)}
            progress={progress}
            side={side}
            style={isWeb ? undefined : { maxHeight }}
          >
            {isWeb ? (
              children
            ) : (
              <ScrollView alwaysBounceVertical={false}>
                {/* Takes the touch before the menu does, as in `Dialog.Panel`. */}
                <View onStartShouldSetResponder={() => true}>{children}</View>
              </ScrollView>
            )}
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
  return <Label className={cn(popup.groupLabel(), className)} {...props} />;
}

function MenuIcon(props: MenuIconProps) {
  return <Icon {...props} />;
}

function MenuItem({
  children,
  className,
  classNames,
  variant = 'default',
  ...props
}: MenuItemProps) {
  return (
    <Item
      className={cn(
        popup.item({ disabled: Boolean(props.disabled) }),
        styles.item({ variant }),
        className,
      )}
      {...props}
    >
      <MenuItemLabel className={classNames?.label} variant={variant}>
        {children}
      </MenuItemLabel>
    </Item>
  );
}

/** As on the web, a checkable row's icons aren't muted. */
function MenuItemLabel({
  children,
  className,
  variant,
}: Pick<MenuItemProps, 'children' | 'className' | 'variant'>) {
  return (
    <IconLook
      icon={styles.icon({ variant })}
      label={cn(styles.itemLabel({ variant }), className)}
      numberOfLines={1}
    >
      {children}
    </IconLook>
  );
}

function MenuRadioGroup<Value extends string>({
  defaultValue,
  onValueChange,
  value,
  ...props
}: MenuRadioGroupProps<Value>) {
  const [currentValue, setValue] = useControllableState(value, defaultValue, onValueChange);

  return (
    <RadioGroup
      onValueChange={(next) => setValue(next as Value)}
      value={currentValue ?? ''}
      {...props}
    />
  );
}

function MenuRadioItem({
  children,
  className,
  classNames,
  closeOnPress = false,
  ...props
}: MenuRadioItemProps) {
  return (
    <RadioItem
      className={cn(
        popup.item({ disabled: Boolean(props.disabled) }),
        styles.item({ checkable: true }),
        className,
      )}
      closeOnPress={closeOnPress}
      {...props}
    >
      <MenuItemLabel className={classNames?.label}>{children}</MenuItemLabel>
      <View className={popup.indicator()}>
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
  return <Separator className={cn(popup.separator(), className)} {...props} />;
}

function MenuShortcut({ className, ...props }: MenuShortcutProps) {
  return <Text className={cn(styles.shortcut(), className)} tone="muted" {...props} />;
}

function MenuSub(props: MenuSubProps) {
  return <Sub {...props} />;
}

function MenuSubContent({ className, ...props }: MenuSubContentProps) {
  return (
    <SubContent
      // On the web, the submenu is a popup beside its trigger.
      className={cn(Platform.OS === 'web' ? styles.content() : styles.subContent(), className)}
      {...props}
    />
  );
}

function MenuSubTrigger({ children, className, classNames, ...props }: MenuSubTriggerProps) {
  const { open } = useSubContext();

  return (
    <SubTrigger
      className={cn(popup.item({ disabled: Boolean(props.disabled) }), className)}
      {...props}
    >
      <MenuItemLabel className={classNames?.label} variant="default">
        {children}
      </MenuItemLabel>
      <View className={styles.chevron()}>
        <View className={styles.chevronMark({ open: Platform.OS !== 'web' && open })} />
      </View>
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
  Icon: MenuIcon,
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
