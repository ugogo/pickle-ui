/**
 * The label of a checkbox, switch or radio; not part of the public API. A
 * disabled control mutes it, found in CSS so a control disabled by its group
 * or field counts too.
 */

const toggleLabelClassName = 'text-sm leading-none font-medium';

const toggleLabelDisabledClassName = 'text-muted-foreground cursor-not-allowed';

/**
 * For a label after its control: `Checkbox.Label`, `Switch.Label`. Base UI
 * renders the control's hidden input between the two.
 */
const toggleLabelAfterControlClassName = [
  toggleLabelClassName,
  '[input:disabled+&]:text-muted-foreground',
  '[input:disabled+&]:cursor-not-allowed',
];

/** For a label around its control: `RadioGroup.Item.Label`. */
const toggleLabelAroundControlClassName = [
  toggleLabelClassName,
  'has-[>[data-disabled]]:text-muted-foreground',
  'has-[>[data-disabled]]:cursor-not-allowed',
];

export {
  toggleLabelAfterControlClassName,
  toggleLabelAroundControlClassName,
  toggleLabelDisabledClassName,
};
