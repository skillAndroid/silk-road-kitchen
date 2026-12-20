import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const colors = {
  red: '#7A1F25',
  gold: '#D6A33A',
  cream: '#FFF9EF',
  ink: '#241D18',
};

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Silk Road Kitchen</Text>
      <View accessible accessibilityLabel="Restaurant photo placeholder" style={styles.photo}>
        <Text style={styles.photoLabel}>Restaurant photo</Text>
      </View>
      <Text style={styles.hours}>Open daily 11:00–23:00</Text>

      <Link href="/booking-placeholder" asChild>
        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Book a table</Text>
        </Pressable>
      </Link>

      <Link href="/(tabs)/menu" asChild>
        <Pressable style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>View menu</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 24,
    paddingVertical: 32,
    backgroundColor: colors.cream,
  },
  title: {
    color: colors.red,
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
  },
  photo: {
    width: '100%',
    maxWidth: 380,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.gold,
    borderRadius: 16,
    backgroundColor: '#F2E7D2',
  },
  photoLabel: {
    color: colors.ink,
    fontSize: 18,
  },
  hours: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '600',
  },
  primaryButton: {
    width: '100%',
    maxWidth: 380,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.red,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryButton: {
    width: '100%',
    maxWidth: 380,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.red,
    borderRadius: 12,
    backgroundColor: colors.gold,
  },
  secondaryButtonText: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
  },
});
