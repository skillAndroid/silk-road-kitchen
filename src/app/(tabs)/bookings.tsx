import { StyleSheet, Text, View } from 'react-native';

export default function BookingsPlaceholderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Bookings come in Phase 5</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF9EF',
    padding: 24,
  },
  text: {
    color: '#241D18',
    fontSize: 18,
    textAlign: 'center',
  },
});
