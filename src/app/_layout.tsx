import { Stack } from 'expo-router';

import { BookingProvider } from '@/context/booking-context';

export default function RootLayout() {
  return (
    <BookingProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="booking-placeholder" />
        <Stack.Screen name="booking" />
      </Stack>
    </BookingProvider>
  );
}
