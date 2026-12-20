import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { formatPrice } from '@/data/menu';
import { useBookings } from '@/context/booking-context';
import { preOrderTotal } from '@/features/bookings/order';

export default function BookingsScreen() {
  const { bookings, isLoaded, updateBooking } = useBookings();
  const sortedBookings = [...bookings].sort((first, second) =>
    `${first.date} ${first.time}`.localeCompare(`${second.date} ${second.time}`),
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Bookings</Text>
      {!isLoaded ? (
        <Text style={styles.text}>Loading bookings…</Text>
      ) : sortedBookings.length === 0 ? (
        <Text style={styles.text}>You have no bookings yet.</Text>
      ) : (
        sortedBookings.map((booking) => (
          <View key={booking.id} style={styles.card}>
            <Text style={styles.bookingTitle}>{booking.date} at {booking.time}</Text>
            <Text style={styles.text}>{booking.guests} guests · Table {booking.table.number}</Text>
            <Text style={styles.text}>Status: {booking.status}</Text>
            {booking.confirmationNumber && (
              <Text style={styles.text}>Confirmation: {booking.confirmationNumber}</Text>
            )}
            {booking.preOrder && (
              <View style={styles.order}>
                <Text style={styles.orderTitle}>Pre-order</Text>
                {booking.preOrder.items.map((item) => (
                  <Text key={item.menuItem.name} style={styles.text}>
                    {item.menuItem.name} × {item.quantity}
                  </Text>
                ))}
                <Text style={styles.text}>Total: {formatPrice(preOrderTotal(booking.preOrder))}</Text>
              </View>
            )}
            {booking.status !== 'cancelled' && (
              <Pressable
                accessibilityRole="button"
                onPress={() => updateBooking({ ...booking, status: 'cancelled' })}
                style={styles.cancelButton}>
                <Text style={styles.cancelText}>Cancel booking</Text>
              </Pressable>
            )}
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    gap: 16,
    padding: 20,
    backgroundColor: '#FFF9EF',
  },
  title: {
    color: '#7A1F25',
    fontSize: 30,
    fontWeight: '700',
  },
  card: {
    gap: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: '#D6A33A',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  bookingTitle: {
    color: '#241D18',
    fontSize: 20,
    fontWeight: '700',
  },
  text: {
    color: '#241D18',
    fontSize: 18,
  },
  order: {
    gap: 6,
    paddingTop: 4,
  },
  orderTitle: {
    color: '#7A1F25',
    fontSize: 18,
    fontWeight: '700',
  },
  cancelButton: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#7A1F25',
  },
  cancelText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
