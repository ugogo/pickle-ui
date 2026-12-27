import '../global.css';

import { PortalHost, useColorToken } from '@pickle-ui/react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaListener } from 'react-native-safe-area-context';
import { Uniwind, useUniwind } from 'uniwind';

export default function Layout() {
  const { theme } = useUniwind();
  const background = useColorToken('background');
  const foreground = useColorToken('foreground');

  return (
    // Gives Uniwind the safe area, which `p-safe` and the overlays' padding read.
    <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)} style={{ flex: 1 }}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: background },
          headerShadowVisible: false,
          headerStyle: { backgroundColor: background },
          headerTintColor: foreground,
          headerTitleStyle: { fontWeight: '600' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Pickle projects' }} />
      </Stack>
      {/* Where Dialog, AlertDialog, Popover, Menu and Autocomplete render, above the screens. */}
      <PortalHost />
    </SafeAreaListener>
  );
}
