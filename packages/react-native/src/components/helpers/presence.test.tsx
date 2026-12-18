import { render, screen, waitFor } from '@testing-library/react-native';
import { Animated, Text } from 'react-native';

import { usePresence } from './motion';

function Probe({ open }: { open: boolean }) {
  const { present } = usePresence(open, { enter: 200, exit: 150 });
  return present ? <Text>Popup</Text> : null;
}

it("doesn't animate an overlay open on its first render", async () => {
  const timing = jest.spyOn(Animated, 'timing');
  await render(<Probe open />);

  expect(screen.getByText('Popup')).toBeOnTheScreen();
  expect(timing).not.toHaveBeenCalled();
});

it('stays mounted while it animates out, then unmounts', async () => {
  const timing = jest.spyOn(Animated, 'timing');
  const { rerender } = await render(<Probe open={false} />);
  expect(screen.queryByText('Popup')).toBeNull();

  await rerender(<Probe open />);
  expect(screen.getByText('Popup')).toBeOnTheScreen();
  expect(timing.mock.lastCall?.[1]).toMatchObject({ duration: 200, toValue: 1 });

  await rerender(<Probe open={false} />);
  expect(timing.mock.lastCall?.[1]).toMatchObject({ duration: 150, toValue: 0 });
  expect(screen.getByText('Popup')).toBeOnTheScreen();
  await waitFor(() => expect(screen.queryByText('Popup')).toBeNull());
});
