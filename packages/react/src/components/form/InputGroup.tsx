'use client';

import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { Button, type ButtonProps } from '../Button';
import { Icon, IconLook, type IconProps } from '../helpers/Icon';
import { field } from '../styles/field';
import { Input, type InputProps } from './Input';
import { Textarea, type TextareaProps } from './Textarea';

const inputGroup = tv({
  slots: {
    addon: [
      'flex h-auto cursor-text select-none items-center justify-center gap-2',
      'leading-none',
      '[&>kbd]:rounded-[calc(var(--radius)-5px)]',
    ],
    base: [
      // Divide adjacent inputs, like Group.Separator does between Inputs.
      '[&>[data-slot=input]~[data-slot=input]]:border-input',
      '[&>[data-slot=input]~[data-slot=input]]:border-s',
      field.frame,
      // The control sets the height, so its `size` sizes the group.
      'inline-flex w-full min-w-0 items-center',
      'has-data-[align=block-end]:flex-col has-data-[align=block-start]:flex-col',
      'has-data-[align=inline-end]:**:[input[data-size=sm]]:pe-1.5',
      'has-data-[align=inline-end]:**:[input]:pe-2',
      'has-data-[align=inline-start]:**:[input[data-size=sm]]:ps-1.5',
      'has-data-[align=inline-start]:**:[input]:ps-2',
      // 2px shorter than a framed `Input`: the group's border adds them back.
      '**:[input[data-size=sm]]:h-6.5',
      '**:[input[data-size=md]]:h-7.5',
      '**:[input[data-size=lg]]:h-8.5',
      // Read by the addons, wherever they sit around the control.
      '[--addon-padding:--spacing(3)]',
      'has-[:is(input,textarea)[data-size=sm]]:[--addon-padding:--spacing(2.5)]',
    ],
    icon: '-mx-0.5 size-4 opacity-80',
    text: [
      'text-muted-foreground overflow-hidden flex items-center gap-2 leading-none',
      'whitespace-nowrap',
    ],
  },
  variants: {
    align: {
      'block-end': {
        addon: ['order-last w-full justify-start px-(--addon-padding) pb-3', '[.border-t]:pt-3'],
      },
      'block-start': {
        addon: ['order-first w-full justify-start px-(--addon-padding) pt-3', '[.border-b]:pb-3'],
      },
      'inline-end': {
        addon: [
          'order-last pe-(--addon-padding)',
          'has-[>:last-child[data-slot=badge]]:-me-1.5',
          'has-[>button]:-me-2',
          'has-[>kbd:last-child]:-me-1.5',
        ],
      },
      'inline-start': {
        addon: [
          'order-first ps-(--addon-padding)',
          'has-[>:last-child[data-slot=badge]]:-ms-1.5',
          'has-[>button]:-ms-2',
          'has-[>kbd:last-child]:-ms-1.5',
        ],
      },
    },
  },
});

const styles = inputGroup();

type InputGroupAddonProps = Pick<VariantProps<typeof inputGroup>, 'align'> &
  React.ComponentProps<'div'>;

type InputGroupButtonProps = ButtonProps & Pick<VariantProps<typeof inputGroup>, 'align'>;

type InputGroupIconProps = IconProps;

type InputGroupInputProps = InputProps;

type InputGroupProps = React.ComponentProps<'div'>;

type InputGroupTextareaProps = TextareaProps;

type InputGroupTextProps = React.ComponentProps<'span'>;

function InputGroupAddon({
  align = 'inline-start',
  children,
  className,
  onMouseDown,
  ...props
}: InputGroupAddonProps) {
  return (
    // react-doctor-disable-next-line react-doctor/no-static-element-interactions -- mousedown delegates focus to the grouped input without making the addon itself a separate control
    <div
      className={styles.addon({ align, className })}
      data-align={align}
      data-slot="input-group-addon"
      onMouseDown={(event) => {
        onMouseDown?.(event);

        const target = event.target as HTMLElement;

        // A press in a menu or popover opened from the addon reaches it through the portal.
        if (event.defaultPrevented || !event.currentTarget.contains(target)) {
          return;
        }

        const isInteractive = target.closest(
          "button, a, input, label, select, textarea, [role='button'], [role='checkbox'], [role='combobox'], [role='listbox'], [role='radio'], [role='switch']",
        );

        if (isInteractive) {
          return;
        }

        event.preventDefault();

        const parent = event.currentTarget.parentElement;
        const input = parent?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
          'input, textarea',
        );

        if (input && !parent?.querySelector('input:focus, textarea:focus')) {
          input.focus();
        }
      }}
      {...props}
    >
      <IconLook className={styles.icon()}>{children}</IconLook>
    </div>
  );
}

function InputGroupButton({
  align = 'inline-end',
  size = 'icon-xs',
  variant = 'ghost',
  ...props
}: InputGroupButtonProps) {
  return (
    <InputGroupAddon align={align}>
      <Button size={size} variant={variant} {...props} />
    </InputGroupAddon>
  );
}

/** 16px in `InputGroup.Button` too, where an `icon-xs` button alone has 14px icons. */
function InputGroupIcon({ className, ...props }: InputGroupIconProps) {
  return <Icon className={cn('size-4', className)} data-slot="input-group-icon" {...props} />;
}

function InputGroupInput(props: InputGroupInputProps) {
  return <Input unstyled {...props} />;
}

function InputGroupRoot({ className, ...props }: InputGroupProps) {
  return (
    <div className={styles.base({ className })} data-slot="input-group" role="group" {...props} />
  );
}

function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return <span className={styles.text({ className })} data-slot="input-group-text" {...props} />;
}

function InputGroupTextarea(props: InputGroupTextareaProps) {
  return <Textarea unstyled {...props} />;
}

/** Frames a text field with icons, text or buttons around it. */
const InputGroup = Object.assign(InputGroupRoot, {
  Addon: InputGroupAddon,
  Button: InputGroupButton,
  Icon: InputGroupIcon,
  Input: InputGroupInput,
  Text: InputGroupText,
  Textarea: InputGroupTextarea,
});

export { InputGroup, InputGroupInput };
export type {
  InputGroupAddonProps,
  InputGroupButtonProps,
  InputGroupIconProps,
  InputGroupInputProps,
  InputGroupProps,
  InputGroupTextareaProps,
  InputGroupTextProps,
};
