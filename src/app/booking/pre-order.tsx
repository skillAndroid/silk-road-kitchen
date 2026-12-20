import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function PreOrderPlaceholderScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.message}>Pre-order comes in Phase 4</Text>
      <Text style={styles.detail}>Draft booking: {bookingId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: '#FFF9EF',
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
});
