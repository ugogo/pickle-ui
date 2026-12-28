import { tv } from '../tv';
import { layoutStyles } from './layout';

/** Both packages use it: ADR 0002. */
export const flexStyles = tv({
  base: 'flex',
  extend: layoutStyles,
  variants: {
    direction: {
      column: 'flex-col',
      'column-reverse': 'flex-col-reverse',
      row: 'flex-row',
      'row-reverse': 'flex-row-reverse',
    },
    wrap: {
      nowrap: 'flex-nowrap',
      wrap: 'flex-wrap',
      'wrap-reverse': 'flex-wrap-reverse',
    },
  },
});
