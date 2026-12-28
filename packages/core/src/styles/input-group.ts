import { tv } from '../tv';

/** Both packages extend it: ADR 0002. The frame is in `fieldStyles`. */
export const inputGroupStyles = tv({
  slots: {
    addon: 'flex flex-row items-center justify-center gap-2',
    base: 'w-full',
    // Follows the frame's corner, 4px away.
    button: 'rounded-sm',
    /** The addon around `InputGroup.Button`, which sits closer to the edge than text. */
    buttonAddon: '',
    icon: 'size-4 opacity-80',
    input: '',
    text: 'text-muted-foreground',
  },
  variants: {
    align: {
      'block-end': { addon: 'w-full justify-start px-3 pb-3' },
      'block-start': { addon: 'w-full justify-start px-3 pt-3' },
      // The input keeps its own padding, so an addon beside it reaches 4px into it. The leading
      // one goes over the input, which comes after it and would take its presses there.
      'inline-end': { addon: '-ms-1 pe-3', buttonAddon: 'pe-1' },
      'inline-start': { addon: 'z-1 -me-1 ps-3', buttonAddon: 'ps-1' },
    },
    // 2px shorter than a framed `Input`: the group's border adds them back.
    size: {
      lg: { input: 'h-8.5' },
      md: { input: 'h-7.5' },
      sm: { input: 'h-6.5' },
    },
  },
});
