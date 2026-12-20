import type { Booking, PreOrder } from '@/types/booking';

export const PRE_ORDER_CUTOFF_MINUTES = 120;

export function canPreOrder(booking: Booking, now = new Date()) {
  const bookingDateTime = new Date(`${booking.date}T${booking.time}:00`);
  const minutesUntilBooking = (bookingDateTime.getTime() - now.getTime()) / 60000;
  return Number.isFinite(minutesUntilBooking) && minutesUntilBooking >= PRE_ORDER_CUTOFF_MINUTES;
}

export function preOrderTotal(preOrder?: PreOrder) {
  return (preOrder?.items ?? []).reduce(
    (total, orderItem) => total + orderItem.menuItem.price * orderItem.quantity,
    0,
  );
}

export function kitchenStartTime(booking: Booking) {
  const items = booking.preOrder?.items ?? [];
  if (items.length === 0) {
    return undefined;
  }

  const longestPreparation = Math.max(
    ...items.map((orderItem) => orderItem.menuItem.preparationMinutes),
  );
  const start = new Date(`${booking.date}T${booking.time}:00`);
  start.setMinutes(start.getMinutes() - longestPreparation);
  const date = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-${String(
    start.getDate(),
  ).padStart(2, '0')}`;
  const time = `${String(start.getHours()).padStart(2, '0')}:${String(start.getMinutes()).padStart(
    2,
    '0',
  )}`;
  return `${date} ${time}`;
}

export function generateConfirmationNumber(bookings: Booking[]) {
  const usedNumbers = new Set(bookings.map((booking) => booking.confirmationNumber));
  let number = 1000;
  while (usedNumbers.has(`SRK-${number}`)) {
    number += 1;
  }
  return `SRK-${number}`;
}

export function confirmBooking(booking: Booking, existingBookings: Booking[], includeOrder: boolean) {
  return {
    ...booking,
    status: 'confirmed' as const,
    confirmationNumber: generateConfirmationNumber(existingBookings),
    preOrder: includeOrder && booking.preOrder?.items.length ? booking.preOrder : undefined,
  };
}
