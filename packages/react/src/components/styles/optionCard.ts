import { cn } from '../../lib/utils';
import { touch } from './touch';

/** Shared look for the cards of `RadioCards` and `CheckboxCards`; not part of the public API. */
const optionCard = {
  /** The card, which is the radio or the checkbox itself. */
  item: cn(
    touch.target,
    // Content starts at the top: the indicators and direct icons center on the first line.
    // Unlike other items, 400 rather than `font-medium`: the card holds running text as well as a name.
    'relative flex cursor-pointer items-start gap-2 text-start text-sm',
    'border-input bg-background rounded-lg border p-3',
    'transition-[background-color,border-color,scale]',
    'duration-(--duration-normal) ease-out-strong motion-reduce:transition-none',
    // Less than a button's 0.96: a card is wider, so the same scale moves its edges further.
    'motion-safe:active:scale-[0.98]',
    'hover:bg-accent dark:bg-input/32 dark:hover:bg-input/64',
    'data-checked:border-primary data-checked:bg-accent',
    'data-disabled:cursor-not-allowed data-disabled:opacity-disabled',
    'data-disabled:hover:bg-background dark:data-disabled:hover:bg-input/32',
    'motion-safe:data-disabled:active:scale-100',
    'data-readonly:cursor-default motion-safe:data-readonly:active:scale-100',
    'aria-invalid:border-destructive dark:aria-invalid:border-destructive/50',
    "[&_svg:not([class*='size-'])]:size-4",
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&>svg]:my-0.5',
  ),
};

export { optionCard };
