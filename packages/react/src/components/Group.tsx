'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Separator, type SeparatorProps } from './Separator';

const group = tv({
  slots: {
    base: [
      'flex w-fit',
      '*:focus-visible:z-1 *:has-focus-visible:z-1',
      'has-[>[data-slot=group]]:gap-2',
      'dark:*:[[data-slot=group-separator]:has(~button:hover):not(:has(~[data-slot=group-separator]~[data-slot]:hover)),[data-slot=group-separator]:has(~[data-slot][data-pressed]):not(:has(~[data-slot=group-separator]~[data-slot][data-pressed]))]:before:bg-input/64',
      'dark:*:[button:hover~[data-slot=group-separator]:not([data-slot]:hover~[data-slot=group-separator]~[data-slot=group-separator]),[data-slot][data-pressed]~[data-slot=group-separator]:not([data-slot][data-pressed]~[data-slot=group-separator]~[data-slot=group-separator])]:before:bg-input/64',
    ],
    separator: [
      'bg-input pointer-events-none relative z-2 dark:before:bg-input/32',
      'before:absolute before:inset-0',
      // The border of a field on either side, as `styles/field.ts` colors it.
      'precedes-field-invalid:bg-destructive/36 follows-field-invalid:bg-destructive/36',
      'precedes-field-focus:bg-ring follows-field-focus:bg-ring',
      'precedes-field-focus:precedes-field-invalid:bg-destructive/64',
      'follows-field-focus:follows-field-invalid:bg-destructive/64',
      // Moves 1px onto the focused field's missing border.
      '[--shift:0px] data-[orientation=horizontal]:translate-y-(--shift)',
      'data-[orientation=vertical]:translate-x-(--shift)',
      'rtl:data-[orientation=vertical]:-translate-x-(--shift)',
      'precedes-field-focus:[--shift:1px] follows-field-focus:[--shift:-1px]',
    ],
    // Its height is a minimum, so it stretches to a taller field or button.
    text: [
      'border-input bg-muted text-muted-foreground inline-flex min-h-8',
      'items-center gap-2 rounded-lg border px-3 text-sm whitespace-nowrap shadow-xs/5',
      'not-dark:bg-clip-padding',
      'inset-shadow-[0_-1px_--theme(--color-black/6%)]',
      'dark:bg-input/64 dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
      '[&_svg:not([class*="size-"])]:size-4',
      '[&_svg]:-mx-0.5 [&_svg]:shrink-0',
    ],
  },
  variants: {
    orientation: {
      horizontal: {
        base: [
          '*:pointer-coarse:after:min-w-auto *:data-slot:has-[~[data-slot]]:rounded-e-none',
          '*:data-slot:has-[~[data-slot]]:border-e-0',
          '*:[[data-slot]~[data-slot]]:rounded-s-none',
          '*:[[data-slot]~[data-slot]]:border-s-0',
          // The frame of an `Autocomplete` is the input inside its wrapper.
          '[&>[data-slot=autocomplete-input-group]:has(~[data-slot])>input]:rounded-e-none',
          '[&>[data-slot=autocomplete-input-group]:has(~[data-slot])>input]:border-e-0',
          '[&>[data-slot]~[data-slot=autocomplete-input-group]>input]:rounded-s-none',
          '[&>[data-slot]~[data-slot=autocomplete-input-group]>input]:border-s-0',
        ],
      },
      vertical: {
        base: [
          'flex-col',
          '*:pointer-coarse:after:min-h-auto *:data-slot:has-[~[data-slot]]:rounded-b-none',
          '*:data-slot:has-[~[data-slot]]:border-b-0',
          '*:[[data-slot]~[data-slot]]:rounded-t-none',
          '*:[[data-slot]~[data-slot]]:border-t-0',
          '[&>[data-slot=autocomplete-input-group]:has(~[data-slot])>input]:rounded-b-none',
          '[&>[data-slot=autocomplete-input-group]:has(~[data-slot])>input]:border-b-0',
          '[&>[data-slot]~[data-slot=autocomplete-input-group]>input]:rounded-t-none',
          '[&>[data-slot]~[data-slot=autocomplete-input-group]>input]:border-t-0',
        ],
      },
    },
  },
});

const styles = group();

const GroupOrientationContext =
  React.createContext<NonNullable<GroupProps['orientation']>>('horizontal');

type GroupProps = React.ComponentProps<'div'> & VariantProps<typeof group>;

type GroupSeparatorProps = Omit<SeparatorProps, 'orientation'> & {
  /** Across the group by default: `vertical` in a horizontal group. */
  orientation?: SeparatorProps['orientation'];
};

type GroupTextProps = useRender.ComponentProps<'div'>;

function GroupRoot({ className, orientation = 'horizontal', ...props }: GroupProps) {
  return (
    <GroupOrientationContext value={orientation}>
      <div
        className={cn(styles.base({ orientation }), className)}
        data-orientation={orientation}
        data-slot="group"
        role="group"
        {...props}
      />
    </GroupOrientationContext>
  );
}

function GroupSeparator({ className, ...props }: GroupSeparatorProps) {
  const groupOrientation = React.use(GroupOrientationContext);

  return (
    <Separator
      className={cn(styles.separator(), className)}
      data-slot="group-separator"
      orientation={groupOrientation === 'vertical' ? 'horizontal' : 'vertical'}
      {...props}
    />
  );
}

function GroupText({ className, render, ...props }: GroupTextProps) {
  const defaultProps = {
    className: cn(styles.text(), className),
    'data-slot': 'group-text',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps(defaultProps, props),
    render,
  });
}

/** Joins buttons and fields that belong together into one control. */
const Group = Object.assign(GroupRoot, {
  Separator: GroupSeparator,
  Text: GroupText,
});

export { Group };
export type { GroupProps, GroupSeparatorProps, GroupTextProps };
