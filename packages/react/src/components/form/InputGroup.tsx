'use client';

import { inputGroupStyles } from '@pickle-ui/core/styles/input-group';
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
  extend: inputGroupStyles,
  slots: {
    addon: [
      'h-auto cursor-text leading-none select-none',
      '[&>kbd]:rounded-[calc(var(--radius)-5px)]',
    ],
    base: [
      // Divide adjacent inputs, like Group.Separator does between Inputs.
      '[&>[data-slot=input]~[data-slot=input]]:border-input',
      '[&>[data-slot=input]~[data-slot=input]]:border-s',
      field.frame,
      // The control sets the height, so its `size` sizes the group.
      'group/input-group isolate inline-flex min-w-0 items-center',
      'has-data-[align=block-end]:flex-col has-data-[align=block-start]:flex-col',
    ],
    text: 'flex items-center gap-2 overflow-hidden leading-none whitespace-nowrap',
  },
  variants: {
    // Beside a `sm` control, wherever it sits in the group, an addon takes the control's padding.
    align: {
      'block-end': {
        addon: [
          'order-last [.border-t]:pt-3',
          'group-has-[:is(input,textarea)[data-size=sm]]/input-group:px-2.5',
        ],
      },
      'block-start': {
        addon: [
          'order-first [.border-b]:pb-3',
          'group-has-[:is(input,textarea)[data-size=sm]]/input-group:px-2.5',
        ],
      },
      'inline-end': {
        addon: [
          'order-last',
          'group-has-[:is(input,textarea)[data-size=sm]]/input-group:pe-2.5',
          'has-[>:last-child[data-slot=badge]]:-me-1.5',
          'has-[>button]:-me-2',
          'has-[>kbd:last-child]:-me-1.5',
        ],
      },
      'inline-start': {
        addon: [
          'order-first',
          'group-has-[:is(input,textarea)[data-size=sm]]/input-group:ps-2.5',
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
      className={cn(styles.addon({ align }), className)}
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
      <IconLook icon={styles.icon()}>{children}</IconLook>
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

function InputGroupIcon(props: InputGroupIconProps) {
  return <Icon data-slot="input-group-icon" {...props} />;
}

function InputGroupInput({ className, size = 'md', ...props }: InputGroupInputProps) {
  return (
    <Input
      className={cn(styles.input({ size: typeof size === 'number' ? 'md' : size }), className)}
      size={size}
      unstyled
      {...props}
    />
  );
}

function InputGroupRoot({ className, ...props }: InputGroupProps) {
  return (
    <div className={cn(styles.base(), className)} data-slot="input-group" role="group" {...props} />
  );
}

function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return <span className={cn(styles.text(), className)} data-slot="input-group-text" {...props} />;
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
