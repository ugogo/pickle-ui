import { tv } from '../tv';

/** Both packages extend it: ADR 0002. The frame is in `fieldStyles`. */
export const inputGroupStyles = tv({
  slots: {
    addon: 'flex flex-row items-center justify-center gap-2',
    base: 'w-full',
    icon: 'size-4 opacity-80',
    text: 'text-muted-foreground',
  },
  variants: {
    align: {
      'block-end': { addon: 'w-full justify-start pb-3' },
      'block-start': { addon: 'w-full justify-start pt-3' },
    },
  },
});
