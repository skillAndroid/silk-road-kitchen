import { Link, router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { formatPrice, menuItems } from '@/data/menu';
import { useBookings } from '@/context/booking-context';
import { canPreOrder } from '@/features/bookings/order';

export default function DishDetailsScreen() {
  const { name, bookingId } = useLocalSearchParams<{ name: string; bookingId?: string }>();
  const { bookings, updateBooking } = useBookings();
  const item = menuItems.find((menuItem) => menuItem.name === name);
  const booking = bookings.find((currentBooking) => currentBooking.id === bookingId);

  if (!item) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Dish not found</Text>
        <BackToMenuButton />
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{item.name}</Text>
      <View style={styles.photoPlaceholder}>
        <Text style={styles.photoText}>{item.name} photo</Text>
      </View>
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.price}>{formatPrice(item.price)}</Text>
      <Text style={styles.preparation}>Preparation time: {item.preparationMinutes} minutes</Text>
      {booking && canPreOrder(booking) && (
        <Pressable
          onPress={() => {
            const existingItems = booking.preOrder?.items ?? [];
            const existingItem = existingItems.find(
              (orderItem) => orderItem.menuItem.name === item.name,
            );
            const items = existingItem
              ? existingItems.map((orderItem) =>
                  orderItem.menuItem.name === item.name
                    ? { ...orderItem, quantity: orderItem.quantity + 1 }
                    : orderItem,
                )
              : [...existingItems, { menuItem: item, quantity: 1 }];
            updateBooking({ ...booking, preOrder: { items } });
            router.back();
          }}
          style={styles.button}>
          <Text style={styles.buttonText}>Add to order</Text>
        </Pressable>
      )}
      <BackToMenuButton />
    </ScrollView>
  );
}

function BackToMenuButton() {
  return (
    <Link href="/(tabs)/menu" asChild>
      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Back to Menu</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    padding: 24,
    backgroundColor: '#FFF9EF',
  },
  title: {
    color: '#7A1F25',
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
  },
  photoPlaceholder: {
    width: '100%',
    maxWidth: 380,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#D6A33A',
    borderRadius: 16,
    backgroundColor: '#F2E7D2',
  },
  photoText: {
    color: '#241D18',
    fontSize: 18,
  },
  category: {
    color: '#241D18',
    fontSize: 18,
  },
  price: {
    color: '#7A1F25',
    fontSize: 22,
    fontWeight: '700',
  },
  preparation: {
    color: '#241D18',
    fontSize: 18,
    textAlign: 'center',
  },
  button: {
    minHeight: 56,
    minWidth: 200,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#7A1F25',
    paddingHorizontal: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
