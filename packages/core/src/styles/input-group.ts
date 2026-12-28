import { tv } from '../tv';

/** Both packages extend it: ADR 0002. The frame is in `fieldStyles`. */
export const inputGroupStyles = tv({
  slots: {
    addon: 'flex flex-row items-center justify-center gap-2',
    // Unlike coss, the parts show in the order they are written. A block addon fills a line.
    base: 'flex w-full flex-row flex-wrap content-center items-center',
    // Follows the frame's corner, 4px away.
    button: 'rounded-sm',
    icon: 'size-4 opacity-80',
    // Shares its line with the inline addons. The color is for a `border-s` between two inputs.
    input: 'border-input flex-1',
    text: 'text-muted-foreground',
  },
  variants: {
    // The input keeps its own padding, so a part beside it reaches 4px into it. The leading one
    // goes over the input, which comes after it and would take its presses there.
    align: {
      'block-end': { addon: 'w-full justify-start px-3 pb-3' },
      'block-start': { addon: 'w-full justify-start px-3 pt-3' },
      'inline-end': { addon: '-ms-1 pe-3', button: '-ms-1 me-1' },
      'inline-start': { addon: 'z-1 -me-1 ps-3', button: 'z-1 ms-1 -me-1' },
    },
    // 2px shorter than a framed `Input`: the group's border adds them back.
    size: {
      lg: { input: 'h-8.5' },
      md: { input: 'h-7.5' },
      sm: { input: 'h-6.5' },
    },
  },
});
