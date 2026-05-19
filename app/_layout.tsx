import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerTitleStyle: { fontWeight: '600' } }}>
        <Stack.Screen name="index" options={{ title: 'Insurance Requests' }} />
        <Stack.Screen name="wizard/[stepIndex]" options={{ title: 'New Request' }} />
        <Stack.Screen name="request/[id]" options={{ title: 'Request Detail' }} />
      </Stack>
    </SafeAreaProvider>
  );
}
