import { Animated, Easing } from 'react-native';

// React Native loads Animated and Easing lazily, on first access. Load them
// once per test file here, so their one-time transform (slow on a cold CI
// cache) isn't charged to the timeout of whichever test first renders a
// spinner.
/* eslint-disable typescript/no-meaningless-void-operator -- reading them is the point */
void Animated.Value;
void Animated.View;
void Easing.linear;
/* eslint-enable typescript/no-meaningless-void-operator */

// Expo UI's sheet is a native view. The mock shows its content while it's
// presented, and an accessibility escape stands in for a swipe down.
/* global jest */
jest.mock('@expo/ui', () => {
  const { createElement } = jest.requireActual('react');
  const { View } = jest.requireActual('react-native');
  return {
    BottomSheet: jest.fn(({ children, isPresented, onDismiss }) =>
      isPresented
        ? createElement(
            View,
            { onAccessibilityEscape: onDismiss, testID: 'bottom-sheet' },
            children,
          )
        : null,
    ),
    Host: jest.fn(({ children }) => children),
    RNHostView: jest.fn(({ children }) => children),
  };
});

// Tests don't load the compiled stylesheet, where Uniwind finds the theme's
// variables: serve the motion tokens straight from `motion.css`.
jest.mock('uniwind', () => {
  const { readFileSync } = jest.requireActual('node:fs');
  const { join } = jest.requireActual('node:path');
  const uniwind = jest.requireActual('uniwind');
  const css = readFileSync(join(__dirname, '../tokens/motion.css'), 'utf8');
  const motion = Object.fromEntries(
    [...css.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
  );
  const read = (name, value) => value ?? motion[name];
  return {
    ...uniwind,
    useCSSVariable: (names) => {
      const values = uniwind.useCSSVariable(names);
      return Array.isArray(names)
        ? names.map((name, index) => read(name, values[index]))
        : read(names, values);
    },
  };
});

// `@rn-primitives` places a popover from its trigger's `measure`, which React
// Native's mock never answers.
const nativeMethods = jest.requireActual(
  require.resolve('@react-native/jest-preset/jest/MockNativeMethods', {
    paths: [require.resolve('jest-expo')],
  }),
);
(nativeMethods.default ?? nativeMethods).measure.mockImplementation((callback) =>
  callback(0, 0, 80, 40, 0, 0),
);
