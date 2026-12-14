'use client';

import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { Button, type ButtonProps } from '../Button';
import { field } from '../styles/field';
import { Input, type InputProps } from './Input';
import { Textarea, type TextareaProps } from './Textarea';

const inputGroup = tv({
  defaultVariants: { align: 'inline-start' },
  slots: {
    addon: [
      'flex h-auto cursor-text select-none items-center justify-center gap-2',
      'leading-none',
      '[&>kbd]:rounded-[calc(var(--radius)-5px)]',
      "[&_svg]:-mx-0.5 [&_svg:not([class*='size-'])]:size-4",
      "not-has-[button]:**:[svg:not([class*='opacity-'])]:opacity-80",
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
    ],
    input: '',
    text: [
      'text-muted-foreground overflow-hidden flex items-center gap-2 leading-none',
      'whitespace-nowrap',
      '[&_svg]:pointer-events-none [&_svg]:-mx-0.5',
      "[&_svg:not([class*='size-'])]:size-4",
    ],
  },
  variants: {
    align: {
      'block-end': {
        addon: [
          'order-last w-full justify-start px-3 pb-3',
          '[.border-t]:pt-3',
          '[[data-size=sm]+&]:px-2.5',
        ],
      },
      'block-start': {
        addon: [
          'order-first w-full justify-start px-3 pt-3',
          '[.border-b]:pb-3',
          '[[data-size=sm]+&]:px-2.5',
        ],
      },
      'inline-end': {
        addon: [
          'order-last pe-3',
          'has-[>:last-child[data-slot=badge]]:-me-1.5',
          'has-[>button]:-me-2',
          'has-[>kbd:last-child]:-me-1.5',
          '[[data-size=sm]+&]:pe-2.5',
        ],
      },
      'inline-start': {
        addon: [
          'order-first ps-3',
          'has-[>:last-child[data-slot=badge]]:-ms-1.5',
          'has-[>button]:-ms-2',
          'has-[>kbd:last-child]:-ms-1.5',
          '[[data-size=sm]+&]:ps-2.5',
        ],
      },
    },
    // 2px shorter than a framed `Input`: the group's border adds them back.
    size: {
      lg: { input: 'h-8.5' },
      md: { input: 'h-7.5' },
      sm: { input: 'h-6.5' },
    },
  },
});

const styles = inputGroup();

type InputGroupAddonProps = Pick<VariantProps<typeof inputGroup>, 'align'> &
  React.ComponentProps<'div'>;

type InputGroupButtonProps = ButtonProps & Pick<VariantProps<typeof inputGroup>, 'align'>;

type InputGroupInputProps = InputProps;

type InputGroupProps = React.ComponentProps<'div'>;

type InputGroupTextareaProps = TextareaProps;

type InputGroupTextProps = React.ComponentProps<'span'>;

function InputGroupAddon({ align = 'inline-start', className, ...props }: InputGroupAddonProps) {
  return (
    // react-doctor-disable-next-line react-doctor/no-static-element-interactions -- mousedown delegates focus to the grouped input without making the addon itself a separate control
    <div
      className={styles.addon({ align, className })}
      data-align={align}
      data-slot="input-group-addon"
      onMouseDown={(event) => {
        const target = event.target as HTMLElement;

        // A press in a menu or popover opened from the addon reaches it through the portal.
        if (!event.currentTarget.contains(target)) {
          return;
        }

        const isInteractive = target.closest(
          "button, a, input, label, select, textarea, [role='button'], [role='checkbox'], [role='combobox'], [role='listbox'], [role='radio'], [role='switch'], [data-slot='select-trigger']",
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
    />
  );
}

function InputGroupButton({
  align = 'inline-end',
  className,
  size = 'icon-xs',
  variant = 'ghost',
  ...props
}: InputGroupButtonProps) {
  return (
    <InputGroupAddon align={align} className={className}>
      <Button size={size} variant={variant} {...props} />
    </InputGroupAddon>
  );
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
    <div className={styles.base({ className })} data-slot="input-group" role="group" {...props} />
  );
}

function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return <span className={styles.text({ className })} {...props} />;
}

function InputGroupTextarea(props: InputGroupTextareaProps) {
  return <Textarea unstyled {...props} />;
}

const InputGroup = Object.assign(InputGroupRoot, {
  Addon: InputGroupAddon,
  Button: InputGroupButton,
  Input: InputGroupInput,
  Text: InputGroupText,
  Textarea: InputGroupTextarea,
});

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
};
export type {
  InputGroupAddonProps,
  InputGroupButtonProps,
  InputGroupInputProps,
  InputGroupProps,
  InputGroupTextareaProps,
  InputGroupTextProps,
};
