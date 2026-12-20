import type { Booking, Table } from '@/types/booking';

export const bookingTimes = Array.from({ length: 12 }, (_, index) => {
  const hour = index + 11;
  return `${String(hour).padStart(2, '0')}:00`;
});

export function isTableFree(
  table: Table,
  date: string,
  time: string,
  bookings: Booking[],
) {
  return !bookings.some(
    (booking) =>
      booking.table.number === table.number &&
      booking.date === date &&
      booking.time === time &&
      booking.status !== 'cancelled',
  );
}

export function findFreeTable(
  tables: Table[],
  bookings: Booking[],
  date: string,
  time: string,
  guests: number,
) {
  return tables.find(
    (table) => table.seats >= guests && isTableFree(table, date, time, bookings),
  );
}

export function findAvailableTimes(
  tables: Table[],
  bookings: Booking[],
  date: string,
  guests: number,
  selectedTime: string,
) {
  return bookingTimes.filter(
    (time) =>
      time !== selectedTime && findFreeTable(tables, bookings, date, time, guests) !== undefined,
  );
}
