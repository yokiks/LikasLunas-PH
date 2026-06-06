import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AdminProvider } from './context/AdminContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AdminProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="herb-detail" options={{ presentation: 'modal' }} />
            <Stack.Screen name="safety-alerts" options={{ presentation: 'modal' }} />
            <Stack.Screen name="handling-guide" options={{ presentation: 'modal' }} />
            <Stack.Screen name="preparation-guide" options={{ presentation: 'modal' }} />
            <Stack.Screen name="health-education" options={{ presentation: 'modal' }} />
            <Stack.Screen name="remedy-guide" options={{ presentation: 'modal' }} />
            <Stack.Screen name="safety-disclaimer" options={{ presentation: 'modal' }} />
            <Stack.Screen name="symptom-search" options={{ presentation: 'modal' }} />
          </Stack>
        </AdminProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

