import { Stack } from 'expo-router';

export default function AppLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="grow-now" />
      <Stack.Screen name="plant" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="adult" />
    </Stack>
  );
}
