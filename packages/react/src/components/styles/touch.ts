import { cn } from '../../lib/utils';

/**
 * A control on a touch screen: a 44px hit area, as Apple and Google ask, no
 * double-tap zoom delaying the tap, and no label selected by a long press.
 *
 * In a `CheckboxGroup` or a `RadioGroup`, `control` and `controlLabel` stop halfway to the next
 * row: any further, a tap on a row's last pixels would pick the next one.
 */
const touch = {
  /** A box, track or circle far smaller than 44px. A label around it has the hit area instead. */
  control: cn(
    'relative touch-manipulation in-[label[data-slot]]:after:hidden',
    'pointer-coarse:after:absolute pointer-coarse:after:size-11',
    'pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2',
    'pointer-coarse:after:-translate-1/2',
    'pointer-coarse:in-data-[slot=checkbox-group]:after:size-[calc(100%+8px)]',
    'pointer-coarse:in-data-[slot=radio-group]:after:size-[calc(100%+8px)]',
  ),
  /** The row of a control and its text. Its hit area sits behind them, so a link still opens. */
  controlLabel: cn(
    'relative isolate touch-manipulation',
    'pointer-coarse:after:absolute pointer-coarse:after:-z-1',
    'pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-3',
    'pointer-coarse:in-data-[slot=checkbox-group]:after:-inset-y-1',
    'pointer-coarse:in-data-[slot=radio-group]:after:-inset-y-1',
    // Up to the description or the error of its field.
    'pointer-coarse:[[data-slot=form-field]>&]:after:-bottom-2',
  ),
  target: cn(
    'touch-manipulation select-none',
    'pointer-coarse:after:absolute pointer-coarse:after:size-full',
    'pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11',
  ),
};

export { touch };
