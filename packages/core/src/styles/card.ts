import { tv } from '../tv';

/** Both packages extend it: ADR 0002. Each spaces the parts vertically: the web needs `has-*`. */
export const cardStyles = tv({
  slots: {
    action: 'self-start',
    base: 'border-border bg-card rounded-2xl border shadow-xs shadow-black/5',
    content: 'px-6',
    description: 'text-sm',
    footer: 'flex-row items-center px-6',
    header: 'gap-1.5 px-6',
    title: 'font-heading',
  },
});
