import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GuestAccessProvider, useGuestAccess } from '../contexts/GuestAccessContext';

function RootNavigator() {
  const { hasGuestAccess } = useGuestAccess();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!hasGuestAccess}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={hasGuestAccess}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <GuestAccessProvider>
        <RootNavigator />
      </GuestAccessProvider>
    </SafeAreaProvider>
  );
}
