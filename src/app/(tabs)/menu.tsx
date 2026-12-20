import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { formatPrice, menuItems } from '@/data/menu';

const categories = [...new Set(menuItems.map((item) => item.category))];

export default function MenuScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Menu</Text>
      {categories.map((category) => (
        <View key={category} style={styles.categorySection}>
          <Text style={styles.categoryTitle}>{category}</Text>
          {menuItems
            .filter((item) => item.category === category)
            .map((item) => (
              <Link
                key={item.name}
                href={{ pathname: '/dish/[name]', params: { name: item.name } }}
                asChild>
                <Pressable style={styles.dishCard}>
                  <View style={styles.photoPlaceholder}>
                    <Text style={styles.photoText}>{item.name} photo</Text>
                  </View>
                  <View style={styles.dishInfo}>
                    <Text style={styles.dishName}>{item.name}</Text>
                    <Text style={styles.price}>{formatPrice(item.price)}</Text>
                  </View>
                </Pressable>
              </Link>
            ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 24,
    padding: 20,
    backgroundColor: '#FFF9EF',
  },
  title: {
    color: '#7A1F25',
    fontSize: 30,
    fontWeight: '700',
  },
  categorySection: {
    gap: 12,
  },
  categoryTitle: {
    color: '#241D18',
    fontSize: 22,
    fontWeight: '700',
  },
  dishCard: {
    minHeight: 96,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#D6A33A',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  photoPlaceholder: {
    width: 80,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#F2E7D2',
  },
  photoText: {
    color: '#241D18',
    fontSize: 18,
    textAlign: 'center',
  },
  dishInfo: {
    flex: 1,
    gap: 6,
  },
  dishName: {
    color: '#241D18',
    fontSize: 20,
    fontWeight: '700',
  },
  price: {
    color: '#7A1F25',
    fontSize: 18,
    fontWeight: '600',
  },
});
