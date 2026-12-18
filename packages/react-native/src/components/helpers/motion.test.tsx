import { render } from '@testing-library/react-native';
import { AccessibilityInfo, Animated } from 'react-native';

import { useAnimatedTo } from './motion';

function Probe({ toValue }: { toValue: number }) {
  useAnimatedTo({ delay: 50, duration: 'short', toValue });
  return null;
}

// Alone in its file: the module reads the setting once.
it('jumps from the first change on when the system asks for less motion', async () => {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
  const timing = jest.spyOn(Animated, 'timing');
  const { rerender } = await render(<Probe toValue={0} />);

  await rerender(<Probe toValue={1} />);

  expect(timing).toHaveBeenCalledTimes(1);
  expect(timing.mock.calls[0][1]).toMatchObject({ delay: 0, duration: 0, toValue: 1 });
});
