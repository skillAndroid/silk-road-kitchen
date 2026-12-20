import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function BookingPlaceholderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>Booking comes in Phase 3</Text>
      <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.button}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    padding: 24,
    backgroundColor: '#FFF9EF',
  },
  message: {
    color: '#241D18',
    fontSize: 20,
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
