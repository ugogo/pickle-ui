'use client';

import { inputGroupStyles } from '@pickle-ui/core/styles/input-group';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { Button, type ButtonProps } from '../Button';
import { Icon, IconLook, type IconProps } from '../helpers/Icon';
import { wrapText } from '../helpers/wrapText';
import { field } from '../styles/field';
import { Input, type InputProps } from './Input';
import { Textarea, type TextareaProps } from './Textarea';

const inputGroup = tv({
  extend: inputGroupStyles,
  slots: {
    addon: 'cursor-text leading-none select-none',
    base: [
      field.frame,
      'isolate min-w-0',
      'has-[>[data-align^=block]]:flex-wrap',
      // The frame already fades what it holds.
      'field-disabled:**:[:disabled,[aria-disabled=true]]:opacity-100',
    ],
    // Clipped sideways only: `leading-none` leaves descenders below the line.
    label: 'min-w-0 overflow-x-clip text-ellipsis whitespace-nowrap',
    text: 'flex items-center gap-2',
  },
  variants: {
    // Leaves the input its 64px, or the addon would take a line of its own in a frame that wraps.
    align: {
      'inline-end': { addon: 'max-w-[calc(100%-4rem)]' },
      'inline-start': { addon: 'max-w-[calc(100%-4rem)]' },
    },
  },
});

const styles = inputGroup();

type InputGroupAddonProps = React.ComponentProps<'div'> & {
  /**
   * Its side of the input, which sets its padding. After the input, set `inline-end` or `block-end`.
   */
  align?: VariantProps<typeof inputGroup>['align'];
};

type InputGroupButtonProps = ButtonProps & {
  /** The side of the input it sits on. For a button above or below, use `InputGroup.Addon`. */
  align?: 'inline-end' | 'inline-start';
};

type InputGroupIconProps = IconProps;

type InputGroupInputProps = Omit<InputProps, 'unstyled'>;

type InputGroupProps = React.ComponentProps<'div'>;

type InputGroupTextareaProps = Omit<TextareaProps, 'unstyled'>;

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
      <IconLook icon={styles.icon()}>
        {wrapText(children, styles.label(), 'input-group-label')}
      </IconLook>
    </div>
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
    <Button
      className={cn(styles.button({ align }), className)}
      data-align={align}
      data-slot="input-group-button"
      size={size}
      variant={variant}
      {...props}
    />
  );
}

function InputGroupIcon(props: InputGroupIconProps) {
  return <Icon data-slot="input-group-icon" {...props} />;
}

function InputGroupInput({ className, size = 'md', ...props }: InputGroupInputProps) {
  return (
    <Input
      className={cn(styles.input({ size }), className)}
      data-slot="input-group-input"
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

function InputGroupText({ children, className, ...props }: InputGroupTextProps) {
  return (
    <span className={cn(styles.text(), className)} data-slot="input-group-text" {...props}>
      {wrapText(children, styles.label(), 'input-group-label')}
    </span>
  );
}

function InputGroupTextarea({ className, ...props }: InputGroupTextareaProps) {
  return (
    <Textarea
      className={cn(styles.textarea(), className)}
      data-slot="input-group-textarea"
      unstyled
      {...props}
    />
  );
}

/** Frames a text field with icons, text or buttons around it, in the order they are written. */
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
