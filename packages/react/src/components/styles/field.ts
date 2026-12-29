import { fieldStyles } from '@pickle-ui/core/styles/field';
import { formStyles } from '@pickle-ui/core/styles/form';

import { cn } from '../../lib/utils';
import { touch } from './touch';

const shared = fieldStyles();

const label = cn(
  formStyles().label(),
  'label-disabled:cursor-not-allowed label-disabled:opacity-disabled',
);

const innerShadow = cn(
  'not-dark:bg-clip-padding',
  'inset-shadow-[0_-1px_--theme(--color-black/4%)]',
  'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
);

/**
 * Shared look for the form controls and their labels; not part of the public API.
 * `base.css` defines `field-*` and `label-disabled`.
 */
const field = {
  /** The box, track or circle of `Checkbox`, `Switch` and `RadioGroup.Item`. */
  control: cn(
    touch.control,
    'inline-flex cursor-pointer',
    'data-disabled:cursor-not-allowed data-readonly:cursor-default',
    // A label around the control already fades both.
    'not-in-[label[data-slot]:has(>input:disabled)]:data-disabled:opacity-disabled',
  ),
  /** The label around a `control` and its text, which sits in a `span` so a link in it gets no gap. */
  // Unlike coss, the label wraps the control, so the control, the gap and the text all toggle it.
  controlLabel: cn(
    label,
    shared.controlLabel(),
    touch.controlLabel,
    'w-fit cursor-pointer has-[>[data-readonly]]:cursor-default',
  ),
  /** The frame of the text fields. */
  frame: cn(
    shared.frame(),
    // Unlike coss, 14px at every width, as on phones: no `sm:` step.
    'text-sm',
    innerShadow,
    'not-field-focus:not-field-invalid:not-field-disabled:hover:border-ring/50',
    // The input inside a frame draws no outline of its own: the frame draws it.
    'field-focus:border-ring field-focus:focus-outline',
    'field-invalid:border-destructive/36',
    'field-focus:field-invalid:border-destructive/64',
    'field-focus:field-invalid:outline-destructive',
    'field-disabled:opacity-disabled',
  ),
  /** The edge that makes a frame, a box or a circle look carved. */
  innerShadow,
  /** The label of a field. */
  label,
};

export { field };
