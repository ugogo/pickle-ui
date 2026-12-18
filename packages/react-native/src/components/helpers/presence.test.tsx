/// <reference types="node" />
import { render, screen, waitFor } from '@testing-library/react-native';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Animated, Text } from 'react-native';

import { EASE_OUT_STRONG, milliseconds, usePresence } from './motion';

function Probe({ open }: { open: boolean }) {
  const { present } = usePresence(open, { enter: 'long', exit: 'normal' });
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

it('eases with the curve `motion.css` declares', () => {
  const css = readFileSync(join(__dirname, '../../../../tokens/motion.css'), 'utf8');
  const points = /--ease-out-strong:\s*cubic-bezier\(([^)]+)\)/
    .exec(css)?.[1]
    .split(',')
    .map(Number);

  expect(points).toEqual([...EASE_OUT_STRONG]);
});

it('reads durations in milliseconds or seconds', () => {
  expect(milliseconds('150ms')).toBe(150);
  expect(milliseconds('0.2s')).toBe(200);
  expect(milliseconds(100)).toBe(100);
  expect(milliseconds(undefined)).toBe(0);
});
