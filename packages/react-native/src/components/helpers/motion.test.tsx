import { render, renderHook } from '@testing-library/react-native';
import { AccessibilityInfo, Animated } from 'react-native';

import { useAnimatedTo, usePresence, useScaleEnter } from './motion';

function Probe({ toValue }: { toValue: number }) {
  useAnimatedTo({ delay: 50, duration: 'short', toValue });
  return null;
}

// Alone in its file: the module reads the setting once, and every test asks for less motion.
it('jumps from the first change on when the system asks for less motion', async () => {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
  const timing = jest.spyOn(Animated, 'timing');
  const { rerender } = await render(<Probe toValue={0} />);

  await rerender(<Probe toValue={1} />);

  expect(timing).toHaveBeenCalledTimes(1);
  expect(timing.mock.calls[0][1]).toMatchObject({ delay: 0, duration: 0, toValue: 1 });
});

it('keeps the fade and drops the scale of an overlay when the system asks for less motion', async () => {
  const timing = jest.spyOn(Animated, 'timing');
  const { rerender } = await renderHook(
    ({ open }: { open: boolean }) => usePresence(open, { enter: 'long', exit: 'normal' }),
    {
      initialProps: { open: false },
    },
  );

  await rerender({ open: true });

  expect(timing.mock.lastCall?.[1]).toMatchObject({ duration: 200, toValue: 1 });
  const { result } = await renderHook(() => useScaleEnter());
  expect(result.current).toBe(1);
});
