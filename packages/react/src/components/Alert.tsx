import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const alert = tv({
  slots: {
    action: [
      'mt-2 flex items-center gap-1.5',
      '@sm:col-start-3 @sm:row-span-2 @sm:row-start-1 @sm:ms-3 @sm:mt-0',
      '@sm:h-(--alert-action)',
    ],
    // A container, so the action sits by the width of the alert, not of the window.
    base: '@container relative w-full rounded-xl border px-3.5 py-3 text-sm',
    // An element can't query its own width: the root holds the grid. The columns of the icon and
    // the action are empty without them, so these two hold the space beside the text.
    content: [
      'grid grid-cols-[auto_1fr] items-start gap-y-0.5 @sm:grid-cols-[auto_1fr_auto]',
      '[:where(&>*)]:col-start-2',
      // Without a description, the action centers on the title's line: 20px is that line.
      '[--alert-action:auto] not-holds-description:[--alert-action:--spacing(5)]',
      '@sm:not-holds-description:gap-y-0',
    ],
    description: [
      'group/description text-muted-foreground flex flex-col gap-2 text-sm',
      'text-pretty wrap-anywhere',
    ],
    icon: [
      'col-start-1 row-start-1 me-3 flex h-5 items-center text-(--alert-icon)',
      '[&_svg]:pointer-events-none [&_svg]:shrink-0',
      "[&_svg:not([class*='size-'])]:size-4",
    ],
    title: 'text-sm leading-5 font-medium text-pretty wrap-anywhere',
  },
  variants: {
    // Replaces `flex`, which a clamp does nothing on.
    truncate: {
      true: {
        description: 'line-clamp-1 text-wrap break-all',
        title: 'line-clamp-1 text-wrap break-all',
      },
    },
    variant: {
      default: {
        base: 'bg-card text-card-foreground [--alert-icon:var(--color-muted-foreground)]',
      },
      destructive: {
        base: [
          'border-destructive/32 bg-destructive-subtle text-foreground',
          '[--alert-icon:var(--color-destructive-subtle-foreground)]',
        ],
      },
      info: {
        base: [
          'border-info/32 bg-info-subtle text-foreground',
          '[--alert-icon:var(--color-info-subtle-foreground)]',
        ],
      },
      success: {
        base: [
          'border-success/32 bg-success-subtle text-foreground',
          '[--alert-icon:var(--color-success-subtle-foreground)]',
        ],
      },
      warning: {
        base: [
          'border-warning/32 bg-warning-subtle text-foreground',
          '[--alert-icon:var(--color-warning-subtle-foreground)]',
        ],
      },
    },
    weight: {
      bold: { description: 'font-semibold', title: 'font-semibold' },
      normal: { title: 'font-normal' },
    },
  },
});

const styles = alert();

type AlertActionProps = React.ComponentProps<'div'>;
type AlertDescriptionProps = AlertTextProps & React.ComponentProps<'div'>;
type AlertIconProps = React.ComponentProps<'div'>;
type AlertProps = Pick<VariantProps<typeof alert>, 'variant'> & React.ComponentProps<'div'>;
type AlertTextProps = Pick<VariantProps<typeof alert>, 'weight'> & {
  /** Cuts the text to one line, with an ellipsis. */
  truncate?: boolean;
};
type AlertTitleProps = AlertTextProps & React.ComponentProps<'div'>;

function AlertAction({ className, ...props }: AlertActionProps) {
  return <div className={cn(styles.action(), className)} data-slot="alert-action" {...props} />;
}

function AlertDescription({ className, truncate, weight, ...props }: AlertDescriptionProps) {
  return (
    <div
      className={cn(styles.description({ truncate, weight }), className)}
      data-slot="alert-description"
      data-truncate={truncate ? '' : undefined}
      data-weight={weight}
      {...props}
    />
  );
}

/**
 * Leading icon slot. Pass an SVG as children; it is sized and tinted to match
 * the alert's `variant`. The wrapper is hidden from assistive technology by
 * default since the title carries the meaning.
 */
function AlertIcon({ className, ...props }: AlertIconProps) {
  return (
    <div aria-hidden className={cn(styles.icon(), className)} data-slot="alert-icon" {...props} />
  );
}

function AlertRoot({ children, className, variant = 'default', ...props }: AlertProps) {
  return (
    <div
      className={cn(styles.base({ variant }), className)}
      data-slot="alert"
      data-variant={variant}
      {...props}
    >
      <div className={styles.content()} data-slot="alert-content">
        {children}
      </div>
    </div>
  );
}

function AlertTitle({ className, truncate, weight, ...props }: AlertTitleProps) {
  return (
    <div
      className={cn(styles.title({ truncate, weight }), className)}
      data-slot="alert-title"
      data-truncate={truncate ? '' : undefined}
      data-weight={weight}
      {...props}
    />
  );
}

/** A notice in the page: a failure, a warning or a tip. */
const Alert = Object.assign(AlertRoot, {
  Action: AlertAction,
  Description: AlertDescription,
  Icon: AlertIcon,
  Title: AlertTitle,
});

export { Alert };
export type {
  AlertActionProps,
  AlertDescriptionProps,
  AlertIconProps,
  AlertProps,
  AlertTitleProps,
};
