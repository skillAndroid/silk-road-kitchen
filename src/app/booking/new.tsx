import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useBookings } from '@/context/booking-context';
import { findAvailableTimes, findFreeTable, bookingTimes } from '@/features/bookings/availability';
import { tables } from '@/data/tables';
import type { Table } from '@/types/booking';

function todayString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${today.getFullYear()}-${month}-${day}`;
}

export default function NewBookingScreen() {
  const { addBooking, bookings, isLoaded } = useBookings();
  const [date, setDate] = useState(todayString());
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [availableTable, setAvailableTable] = useState<Table | undefined>();
  const [alternatives, setAlternatives] = useState<string[]>([]);
  const [checkedAvailability, setCheckedAvailability] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  function checkAvailability(nextTime = time) {
    setTime(nextTime);
    setCheckedAvailability(true);
    const table = findFreeTable(tables, bookings, date, nextTime, guests);
    setAvailableTable(table);
    setAlternatives(
      table ? [] : findAvailableTimes(tables, bookings, date, guests, nextTime),
    );
    setError('');
  }

  function changeGuests(nextGuests: number) {
    const safeGuests = Math.max(1, Math.min(12, nextGuests));
    setGuests(safeGuests);
    setAvailableTable(undefined);
    setAlternatives([]);
    setCheckedAvailability(false);
  }

  function submitBooking() {
    if (!availableTable) {
      setError('Check that your time is available first.');
      return;
    }
    if (!name.trim() || !phone.trim()) {
      setError('Enter your name and phone number to continue.');
      return;
    }

    const bookingId = `booking-${Date.now()}`;
    addBooking({
      id: bookingId,
      date,
      time,
      guests,
      status: 'requested',
      customer: { name: name.trim(), phone: phone.trim() },
      table: availableTable,
    });
    router.push({ pathname: '/booking/pre-order', params: { bookingId } });
  }

  if (!isLoaded) {
    return (
      <View style={styles.container}>
        <Text style={styles.helper}>Loading bookings…</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Book a table</Text>

      <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
      <TextInput
        accessibilityLabel="Booking date"
        keyboardType="numbers-and-punctuation"
        onChangeText={(value) => {
          setDate(value);
          setAvailableTable(undefined);
          setAlternatives([]);
          setCheckedAvailability(false);
        }}
        style={styles.input}
        value={date}
      />

      <Text style={styles.label}>Time</Text>
      <View style={styles.timeOptions}>
        {bookingTimes.map((slot) => (
          <Pressable
            accessibilityRole="button"
            key={slot}
            onPress={() => checkAvailability(slot)}
            style={[styles.timeButton, time === slot && styles.selectedTime]}>
            <Text style={[styles.timeText, time === slot && styles.selectedTimeText]}>{slot}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Guests</Text>
      <View style={styles.guestControls}>
        <Pressable
          accessibilityLabel="Decrease guests"
          accessibilityRole="button"
          disabled={guests <= 1}
          onPress={() => changeGuests(guests - 1)}
          style={styles.adjustButton}>
          <Text style={styles.buttonText}>−</Text>
        </Pressable>
        <Text style={styles.guestCount}>{guests}</Text>
        <Pressable
          accessibilityLabel="Increase guests"
          accessibilityRole="button"
          disabled={guests >= 12}
          onPress={() => changeGuests(guests + 1)}
          style={styles.adjustButton}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>

      <Pressable onPress={() => checkAvailability()} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Check availability</Text>
      </Pressable>

      {availableTable && (
        <View style={styles.result}>
          <Text style={styles.resultText}>Time available — Table {availableTable.number}</Text>
          <Text style={styles.label}>Your name</Text>
          <TextInput onChangeText={setName} style={styles.input} value={name} />
          <Text style={styles.label}>Phone number</Text>
          <TextInput
            keyboardType="phone-pad"
            onChangeText={setPhone}
            style={styles.input}
            value={phone}
          />
          <Pressable onPress={submitBooking} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Continue to pre-order</Text>
          </Pressable>
        </View>
      )}

      {!availableTable && alternatives.length > 0 && (
        <View style={styles.result}>
          <Text style={styles.resultText}>No table is free at {time}. Try another time:</Text>
          <View style={styles.timeOptions}>
            {alternatives.map((slot) => (
              <Pressable key={slot} onPress={() => checkAvailability(slot)} style={styles.timeButton}>
                <Text style={styles.timeText}>{slot}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      {!!error && <Text style={styles.error}>{error}</Text>}
      {!availableTable && alternatives.length === 0 && (
        <Text style={styles.helper}>
          {checkedAvailability
            ? 'No table is available for this guest count on this date.'
            : 'Choose a date, time, and guest count, then check availability.'}
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    padding: 20,
    backgroundColor: '#FFF9EF',
  },
  title: {
    color: '#7A1F25',
    fontSize: 30,
    fontWeight: '700',
  },
  label: {
    color: '#241D18',
    fontSize: 18,
    fontWeight: '600',
  },
  input: {
    minHeight: 56,
    borderWidth: 1,
    borderColor: '#7A1F25',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    color: '#241D18',
    fontSize: 18,
    paddingHorizontal: 14,
  },
  timeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeButton: {
    minHeight: 56,
    minWidth: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#7A1F25',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
  },
  selectedTime: {
    backgroundColor: '#7A1F25',
  },
  timeText: {
    color: '#241D18',
    fontSize: 18,
  },
  selectedTimeText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  guestControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  adjustButton: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#7A1F25',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  guestCount: {
    color: '#241D18',
    fontSize: 22,
    fontWeight: '700',
  },
  primaryButton: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#7A1F25',
    paddingHorizontal: 16,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  result: {
    gap: 12,
    paddingTop: 8,
  },
  resultText: {
    color: '#241D18',
    fontSize: 20,
    fontWeight: '700',
  },
  error: {
    color: '#7A1F25',
    fontSize: 18,
    fontWeight: '700',
  },
  helper: {
    color: '#241D18',
    fontSize: 18,
  },
});
