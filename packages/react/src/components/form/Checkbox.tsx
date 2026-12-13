'use client';

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { IconCheck, IconMinus } from '@tabler/icons-react';
import * as React from 'react';

import { cn, type SlotClassNames } from '../../lib/utils';

type CheckboxLabelProps = Omit<React.ComponentProps<'label'>, 'htmlFor'> & {
  htmlFor: string;
};

type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  classNames?: SlotClassNames<'field' | 'indicator' | 'label'>;
  label?: React.ReactNode;
  size?: 'md' | 'sm';
};

function CheckboxControl({
  className,
  classNames,
  nativeButton = true,
  // react-doctor-disable-next-line react-doctor/control-has-associated-label -- consumers provide aria-label/aria-labelledby, or CheckboxRoot wires this button to the sibling label by id
  render = <button type="button" />,
  size = 'md',
  ...props
}: Omit<CheckboxProps, 'label'>) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        'group/checkbox border-input bg-background ring-ring relative inline-flex',
        'shrink-0 cursor-pointer items-center justify-center rounded-[.25rem] border',
        'shadow-xs/5 transition-shadow outline-none',
        'aria-invalid:border-destructive/36',
        'focus-visible:ring-ring focus-visible:ring-offset-background',
        'aria-invalid:focus-visible:border-destructive/64',
        'aria-invalid:focus-visible:ring-destructive/48 focus-visible:ring-2',
        'focus-visible:ring-offset-1',
        'dark:not-data-checked:bg-input/32 dark:aria-invalid:ring-destructive/24',
        'dark:not-data-disabled:not-data-checked:not-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)]',
        'not-dark:bg-clip-padding',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-[3px]',
        'not-data-disabled:not-data-checked:not-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)]',
        'data-disabled:cursor-not-allowed data-disabled:opacity-64',
        'data-[size=md]:size-4.5',
        'data-[size=sm]:size-3.5',
        '[[data-disabled],[data-checked],[aria-invalid]]:shadow-none',
        className,
      )}
      data-size={size}
      data-slot="checkbox"
      nativeButton={nativeButton}
      render={render}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className={cn(
          'text-primary-foreground absolute -inset-px flex items-center justify-center',
          'group/checkbox-indicator rounded-[.25rem] transition-[opacity,background-color]',
          'duration-100 ease-out',
          'data-indeterminate:text-foreground',
          'not-data-indeterminate:bg-primary',
          'motion-reduce:transition-none',
          'data-ending-style:opacity-0',
          'data-starting-style:opacity-0',
          classNames?.indicator,
        )}
        data-slot="checkbox-indicator"
      >
        {/* Tabler's check path is 21.2 units long: a 24-unit dash offset by 25 hides it, round cap
            included, and easing the offset to 0 draws it from its start. */}
        <IconCheck
          className={cn(
            'transition-[stroke-dashoffset] delay-50 duration-150 ease-out',
            '[stroke-dasharray:24]',
            'group-data-starting-style/checkbox-indicator:[stroke-dashoffset:25]',
            'group-data-[size=md]/checkbox:size-3',
            'group-data-[size=sm]/checkbox:size-2.5',
            'motion-reduce:transition-none',
            '[[data-indeterminate]_&]:hidden',
          )}
        />
        <IconMinus
          className={cn(
            'hidden',
            'group-data-[size=md]/checkbox:size-3',
            'group-data-[size=sm]/checkbox:size-2.5',
            '[[data-indeterminate]_&]:block',
          )}
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

function CheckboxLabel({ className, htmlFor, ...props }: CheckboxLabelProps) {
  return (
    <label
      className={cn(
        'text-sm leading-none font-medium',
        // Base UI renders a hidden input between the control and its label.
        '[input:disabled+&]:text-muted-foreground [input:disabled+&]:cursor-not-allowed',
        className,
      )}
      data-slot="checkbox-label"
      htmlFor={htmlFor}
      {...props}
    />
  );
}

function CheckboxRoot({ classNames, id, label, ...props }: CheckboxProps) {
  const generatedId = React.useId();

  if (!label) {
    return <CheckboxControl classNames={classNames} id={id} {...props} />;
  }

  const checkboxId = id ?? generatedId;

  return (
    <div className={cn('flex items-center gap-2', classNames?.field)} data-slot="checkbox-field">
      <CheckboxControl classNames={classNames} id={checkboxId} {...props} />
      <CheckboxLabel className={classNames?.label} htmlFor={checkboxId}>
        {label}
      </CheckboxLabel>
    </div>
  );
}

const Checkbox = Object.assign(CheckboxRoot, {
  Label: CheckboxLabel,
});

export { Checkbox };
export type { CheckboxLabelProps, CheckboxProps };
