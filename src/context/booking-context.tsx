import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import type { PropsWithChildren } from 'react';

import type { Booking } from '@/types/booking';

type BookingContextValue = {
  bookings: Booking[];
  isLoaded: boolean;
  addBooking: (booking: Booking) => void;
  updateBooking: (booking: Booking) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);
const STORAGE_KEY = '@silk-road-kitchen/bookings';

export function BookingProvider({ children }: PropsWithChildren) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadBookings() {
      try {
        const storedBookings = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedBookings) {
          const parsedBookings: unknown = JSON.parse(storedBookings);
          if (Array.isArray(parsedBookings)) {
            setBookings(parsedBookings as Booking[]);
          }
        }
      } catch {
        setBookings([]);
      } finally {
        if (isMounted) {
          setIsLoaded(true);
        }
      }
    }

    void loadBookings();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookings)).catch(() => undefined);
  }, [bookings, isLoaded]);

  function addBooking(booking: Booking) {
    setBookings((current) => [...current, booking]);
  }

  function updateBooking(updatedBooking: Booking) {
    setBookings((current) =>
      current.map((booking) => (booking.id === updatedBooking.id ? updatedBooking : booking)),
    );
  }

  return (
    <BookingContext.Provider value={{ bookings, isLoaded, addBooking, updateBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used inside BookingProvider.');
  }
  return context;
}
