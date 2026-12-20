import { StyleSheet, Text, View } from 'react-native';

export default function MenuPlaceholderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Menu comes in Phase 2</Text>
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
