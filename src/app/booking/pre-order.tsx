import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useBookings } from '@/context/booking-context';
import { formatPrice, menuItems } from '@/data/menu';
import { canPreOrder, confirmBooking, kitchenStartTime, preOrderTotal } from '@/features/bookings/order';

export default function PreOrderScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const { bookings, updateBooking } = useBookings();
  const booking = bookings.find((currentBooking) => currentBooking.id === bookingId);

  if (!booking) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Booking not found</Text>
      </View>
    );
  }

  const currentBooking = booking;
  const eligible = canPreOrder(currentBooking);
  const items = currentBooking.preOrder?.items ?? [];
  const startTime = kitchenStartTime(currentBooking);

  function setQuantity(menuItemName: string, quantity: number) {
    const nextItems = items
      .map((orderItem) =>
        orderItem.menuItem.name === menuItemName ? { ...orderItem, quantity } : orderItem,
      )
      .filter((orderItem) => orderItem.quantity > 0);
    updateBooking({
      ...currentBooking,
      preOrder: nextItems.length > 0 ? { items: nextItems } : undefined,
    });
  }

  function openDish(menuItemName: string) {
    router.push({ pathname: '/dish/[name]', params: { name: menuItemName, bookingId } });
  }

  function finish(includeOrder: boolean) {
    const confirmed = confirmBooking(currentBooking, bookings, includeOrder);
    updateBooking(confirmed);
    router.replace({ pathname: '/booking/confirmed', params: { bookingId } });
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Pre-order</Text>
      <Text style={styles.detail}>
        {currentBooking.date} at {currentBooking.time} · {currentBooking.guests} guests
      </Text>

      {!eligible ? (
        <Text style={styles.message}>
          Pre-orders must be made at least 2 hours before your booking. You can still confirm your table.
        </Text>
      ) : (
        <>
          <Text style={styles.sectionTitle}>Choose dishes</Text>
          {menuItems.map((item) => (
            <Pressable key={item.name} onPress={() => openDish(item.name)} style={styles.dishButton}>
              <Text style={styles.dishText}>View {item.name} · {formatPrice(item.price)}</Text>
            </Pressable>
          ))}

          {items.map((orderItem) => (
            <View key={orderItem.menuItem.name} style={styles.orderRow}>
              <View style={styles.orderInfo}>
                <Text style={styles.orderName}>{orderItem.menuItem.name}</Text>
                <Text style={styles.detail}>
                  {formatPrice(orderItem.menuItem.price)} × {orderItem.quantity}
                </Text>
              </View>
              <Pressable
                accessibilityLabel={`Decrease ${orderItem.menuItem.name} quantity`}
                onPress={() => setQuantity(orderItem.menuItem.name, orderItem.quantity - 1)}
                style={styles.quantityButton}>
                <Text style={styles.quantityText}>−</Text>
              </Pressable>
              <Text style={styles.quantityNumber}>{orderItem.quantity}</Text>
              <Pressable
                accessibilityLabel={`Increase ${orderItem.menuItem.name} quantity`}
                onPress={() => setQuantity(orderItem.menuItem.name, orderItem.quantity + 1)}
                style={styles.quantityButton}>
                <Text style={styles.quantityText}>+</Text>
              </Pressable>
            </View>
          ))}

          <Text style={styles.total}>Total: {formatPrice(preOrderTotal(currentBooking.preOrder))}</Text>
          {startTime && <Text style={styles.detail}>Kitchen start time: {startTime}</Text>}
        </>
      )}

      <Pressable onPress={() => finish(false)} style={styles.secondaryButton}>
        <Text style={styles.secondaryText}>Skip pre-order</Text>
      </Pressable>
      <Pressable onPress={() => finish(true)} style={styles.primaryButton}>
        <Text style={styles.primaryText}>Confirm booking</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    gap: 16,
    padding: 24,
    backgroundColor: '#FFF9EF',
  },
  title: {
    alignSelf: 'stretch',
    color: '#7A1F25',
    fontSize: 30,
    fontWeight: '700',
  },
  sectionTitle: {
    alignSelf: 'stretch',
    color: '#241D18',
    fontSize: 20,
    fontWeight: '700',
  },
  message: {
    color: '#241D18',
    fontSize: 20,
    textAlign: 'center',
  },
  detail: {
    color: '#241D18',
    fontSize: 18,
    textAlign: 'center',
  },
  dishButton: {
    minHeight: 56,
    alignSelf: 'stretch',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D6A33A',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
  },
  dishText: {
    color: '#241D18',
    fontSize: 18,
  },
  orderRow: {
    minHeight: 56,
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  orderInfo: {
    flex: 1,
  },
  orderName: {
    color: '#241D18',
    fontSize: 18,
    fontWeight: '700',
  },
  quantityButton: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#7A1F25',
  },
  quantityText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  quantityNumber: {
    minWidth: 24,
    color: '#241D18',
    fontSize: 18,
    textAlign: 'center',
  },
  total: {
    alignSelf: 'stretch',
    color: '#7A1F25',
    fontSize: 22,
    fontWeight: '700',
  },
  primaryButton: {
    minHeight: 56,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#7A1F25',
    paddingHorizontal: 16,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryButton: {
    minHeight: 56,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#7A1F25',
    borderRadius: 12,
    backgroundColor: '#D6A33A',
    paddingHorizontal: 16,
  },
  secondaryText: {
    color: '#241D18',
    fontSize: 18,
    fontWeight: '700',
  },
});
