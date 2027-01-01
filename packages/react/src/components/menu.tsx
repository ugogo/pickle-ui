'use client';

import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import { menuStyles } from '@pickle-ui/core/styles/menu';
import { IconCheck, IconChevronRight, IconCircleFilled } from '@tabler/icons-react';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Icon, IconLook, type IconProps } from './helpers/icon';
import { wrapText } from './helpers/wrap-text';
import { popup } from './styles/popup';
import { Text, type TextProps } from './text';

type MenuCheckboxItemProps = React.ComponentProps<typeof MenuPrimitive.CheckboxItem>;
type MenuContentProps = Pick<
  React.ComponentProps<typeof MenuPrimitive.Positioner>,
  'align' | 'alignOffset' | 'anchor' | 'side' | 'sideOffset'
> &
  React.ComponentProps<typeof MenuPrimitive.Popup> & {
    /** Props for Base UI's `Menu.Portal`, such as `container` or `keepMounted`. */
    portalProps?: MenuPrimitive.Portal.Props;
  };
type MenuGroupLabelProps = React.ComponentProps<typeof MenuPrimitive.GroupLabel>;
type MenuGroupProps = React.ComponentProps<typeof MenuPrimitive.Group>;
type MenuIconProps = IconProps;
type MenuItemProps = Pick<VariantProps<typeof menu>, 'variant'> &
  React.ComponentProps<typeof MenuPrimitive.Item>;
type MenuLinkItemProps = React.ComponentProps<typeof MenuPrimitive.LinkItem>;
type MenuProps = React.ComponentProps<typeof MenuPrimitive.Root>;
type MenuRadioGroupProps<Value = unknown> = MenuPrimitive.RadioGroup.Props<Value>;
type MenuRadioItemProps = React.ComponentProps<typeof MenuPrimitive.RadioItem>;
type MenuSeparatorProps = React.ComponentProps<typeof MenuPrimitive.Separator>;
type MenuShortcutProps = Omit<TextProps, 'as'>;
type MenuSubContentProps = MenuContentProps;
type MenuSubProps = React.ComponentProps<typeof MenuPrimitive.SubmenuRoot>;
type MenuSubTriggerProps = React.ComponentProps<typeof MenuPrimitive.SubmenuTrigger>;
type MenuTriggerProps = React.ComponentProps<typeof MenuPrimitive.Trigger>;

const menu = tv({
  extend: menuStyles,
  slots: {
    check: 'size-4',
    chevron: 'text-muted-foreground size-4 shrink-0 rtl:rotate-180',
    content: [
      popup.content(),
      'max-h-(--available-height) max-w-(--available-width)',
      'overflow-x-hidden overflow-y-auto outline-none',
    ],
    positioner: 'z-50',
    radioDot: 'size-2',
    subTrigger: 'data-popup-open:bg-accent data-popup-open:text-accent-foreground',
    text: 'truncate',
  },
  variants: {
    variant: {
      destructive: {
        item: [
          'data-highlighted:bg-destructive/10',
          'data-highlighted:text-destructive-subtle-foreground',
          'dark:data-highlighted:bg-destructive/20',
        ],
      },
    },
  },
});

const styles = menu();

function MenuCheckboxItem({ children, className, ...props }: MenuCheckboxItemProps) {
  return (
    <MenuPrimitive.CheckboxItem
      className={cn(
        ({ disabled }: MenuPrimitive.CheckboxItem.State) =>
          cn(popup.item({ disabled }), styles.item({ checkable: true })),
        className,
      )}
      data-slot="menu-checkbox-item"
      {...props}
    >
      <span className={popup.indicator()} data-slot="menu-checkbox-item-indicator">
        <MenuPrimitive.CheckboxItemIndicator>
          <IconCheck className={styles.check()} />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      <MenuItemContent icon={styles.icon()}>{children}</MenuItemContent>
    </MenuPrimitive.CheckboxItem>
  );
}

function MenuContent({
  align = 'start',
  alignOffset = 0,
  anchor,
  className,
  portalProps,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: MenuContentProps) {
  return (
    <MenuPrimitive.Portal {...portalProps}>
      <MenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className={styles.positioner()}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          className={cn(styles.content(), className)}
          data-slot="menu-content"
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function MenuGroup(props: MenuGroupProps) {
  return <MenuPrimitive.Group data-slot="menu-group" {...props} />;
}

function MenuGroupLabel({ className, ...props }: MenuGroupLabelProps) {
  return (
    <MenuPrimitive.GroupLabel
      className={cn(popup.groupLabel(), className)}
      data-slot="menu-group-label"
      {...props}
    />
  );
}

function MenuIcon(props: MenuIconProps) {
  return <Icon data-slot="menu-icon" {...props} />;
}

function MenuItem({ children, className, variant = 'default', ...props }: MenuItemProps) {
  return (
    <MenuPrimitive.Item
      className={cn(
        ({ disabled }: MenuPrimitive.Item.State) =>
          cn(popup.item({ disabled }), styles.item({ variant }), styles.itemLabel({ variant })),
        className,
      )}
      data-slot="menu-item"
      data-variant={variant}
      {...props}
    >
      <MenuItemContent icon={styles.icon({ variant })}>{children}</MenuItemContent>
    </MenuPrimitive.Item>
  );
}

function MenuItemContent({ children, icon }: { children: React.ReactNode; icon: string }) {
  return <IconLook icon={icon}>{wrapText(children, styles.text(), 'menu-item-label')}</IconLook>;
}

/** A link to a page, with `href` or a router's link in `render`. `closeOnClick` closes the menu. */
function MenuLinkItem({ children, className, ...props }: MenuLinkItemProps) {
  return (
    <MenuPrimitive.LinkItem
      className={cn(popup.item(), className)}
      data-slot="menu-link-item"
      {...props}
    >
      <MenuItemContent icon={styles.icon({ variant: 'default' })}>{children}</MenuItemContent>
    </MenuPrimitive.LinkItem>
  );
}

function MenuRadioGroup<Value>(props: MenuRadioGroupProps<Value>) {
  return <MenuPrimitive.RadioGroup data-slot="menu-radio-group" {...props} />;
}

function MenuRadioItem({ children, className, ...props }: MenuRadioItemProps) {
  return (
    <MenuPrimitive.RadioItem
      className={cn(
        ({ disabled }: MenuPrimitive.RadioItem.State) =>
          cn(popup.item({ disabled }), styles.item({ checkable: true })),
        className,
      )}
      data-slot="menu-radio-item"
      {...props}
    >
      <span className={popup.indicator()} data-slot="menu-radio-item-indicator">
        <MenuPrimitive.RadioItemIndicator>
          <IconCircleFilled className={styles.radioDot()} />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      <MenuItemContent icon={styles.icon()}>{children}</MenuItemContent>
    </MenuPrimitive.RadioItem>
  );
}

function MenuRoot(props: MenuProps) {
  return <MenuPrimitive.Root {...props} />;
}

function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return (
    <MenuPrimitive.Separator
      className={cn(popup.separator(), className)}
      data-slot="menu-separator"
      {...props}
    />
  );
}

function MenuShortcut({ className, ...props }: MenuShortcutProps) {
  return (
    <Text
      as="span"
      className={cn(styles.shortcut(), className)}
      data-slot="menu-shortcut"
      tone="muted"
      {...props}
    />
  );
}

function MenuSub(props: MenuSubProps) {
  return <MenuPrimitive.SubmenuRoot {...props} />;
}

function MenuSubContent({
  align = 'start',
  alignOffset = -5,
  side = 'inline-end',
  sideOffset = 0,
  ...props
}: MenuSubContentProps) {
  return (
    <MenuContent
      align={align}
      alignOffset={alignOffset}
      data-slot="menu-sub-content"
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

function MenuSubTrigger({ children, className, ...props }: MenuSubTriggerProps) {
  return (
    <MenuPrimitive.SubmenuTrigger
      className={cn(
        ({ disabled }: MenuPrimitive.SubmenuTrigger.State) =>
          cn(popup.item({ disabled }), styles.subTrigger()),
        className,
      )}
      data-slot="menu-sub-trigger"
      {...props}
    >
      <MenuItemContent icon={styles.icon({ variant: 'default' })}>{children}</MenuItemContent>
      <IconChevronRight className={styles.chevron()} />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function MenuTrigger(props: MenuTriggerProps) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...props} />;
}

/** A list of actions that opens from a button. Use `Select` to pick a value. */
const Menu = Object.assign(MenuRoot, {
  CheckboxItem: MenuCheckboxItem,
  Content: MenuContent,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Icon: MenuIcon,
  Item: MenuItem,
  LinkItem: MenuLinkItem,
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
export type {
  MenuCheckboxItemProps,
  MenuContentProps,
  MenuGroupLabelProps,
  MenuGroupProps,
  MenuIconProps,
  MenuItemProps,
  MenuLinkItemProps,
  MenuProps,
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuSeparatorProps,
  MenuShortcutProps,
  MenuSubContentProps,
  MenuSubProps,
  MenuSubTriggerProps,
  MenuTriggerProps,
};
