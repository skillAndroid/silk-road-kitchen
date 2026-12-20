import { Link, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { formatPrice } from '@/data/menu';
import { preOrderTotal } from '@/features/bookings/order';
import { useBookings } from '@/context/booking-context';

export default function BookingConfirmedScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const { bookings } = useBookings();
  const booking = bookings.find((currentBooking) => currentBooking.id === bookingId);

  if (!booking) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Booking not found</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Booking confirmed</Text>
      <Text style={styles.confirmation}>Confirmation number: {booking.confirmationNumber}</Text>
      <Text style={styles.detail}>{booking.date} at {booking.time}</Text>
      <Text style={styles.detail}>{booking.guests} guests · Table {booking.table.number}</Text>
      {booking.preOrder && (
        <View style={styles.order}>
          <Text style={styles.orderTitle}>Pre-order saved for the kitchen</Text>
          {booking.preOrder.items.map((item) => (
            <Text key={item.menuItem.name} style={styles.detail}>
              {item.menuItem.name} × {item.quantity}
            </Text>
          ))}
          <Text style={styles.detail}>Total: {formatPrice(preOrderTotal(booking.preOrder))}</Text>
        </View>
      )}
      <Link href="/(tabs)" style={styles.doneLink}>
        <Text style={styles.doneText}>Done</Text>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 24,
    backgroundColor: '#FFF9EF',
  },
  title: {
    color: '#7A1F25',
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
  },
  confirmation: {
    color: '#241D18',
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  detail: {
    color: '#241D18',
    fontSize: 18,
    textAlign: 'center',
  },
  order: {
    gap: 8,
    paddingVertical: 8,
  },
  orderTitle: {
    color: '#241D18',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  doneLink: {
    minHeight: 56,
    minWidth: 200,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#7A1F25',
    paddingHorizontal: 20,
  },
  doneText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
