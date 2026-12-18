import { type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';

/**
 * Lifts a dialog above the keyboard on native. The web leaves its popup as Radix's overlay child,
 * which the keyboard doesn't cover.
 */
export function AvoidKeyboard({ children }: { children: ReactNode }) {
  if (Platform.OS === 'web') return children;

  return (
    // shortcut: checked on iOS only; Android's edge-to-edge may want behavior="height".
    <KeyboardAvoidingView behavior="padding" className="w-full flex-1 items-center justify-center">
      {children}
    </KeyboardAvoidingView>
  );
}
