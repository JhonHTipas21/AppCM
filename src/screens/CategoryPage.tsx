import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView } from 'react-native';
import { theme } from '../theme';
import TagChip from '../components/TagChip';
import ServiceCard from '../components/ServiceCard';

const CATEGORIES = ['Todo', 'Limpieza', 'Barbería', 'Mecánica', 'Electricidad', 'Pintura'];

const DATA = [
  { id: '1', name: 'Juan', role: 'Paint', rating: 4.1, done: 15, priceHr: '$54/hr',
    photo: 'https://images.unsplash.com/photo-1581091226825-b8de31cb7c4b?w=300' },
  { id: '2', name: 'Valeria', role: 'Cleaning', rating: 5, done: 55, priceHr: '$54/hr',
    photo: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300' },
  { id: '3', name: 'Pedro', role: 'Paint', rating: 4.1, done: 20, priceHr: '$54/hr',
    photo: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=300' },
  { id: '4', name: 'Camila', role: 'Laundry', rating: 4.1, done: 5, priceHr: '$54/hr',
    photo: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300' },
];

export default function CategoryPage() {
  const [cat, setCat] = useState('Todo');

  const filtered = useMemo(() => {
    if (cat === 'Todo') return DATA;
    return DATA.filter(d =>
      (cat === 'Barbería' && d.role === 'Barber') ||
      (cat === 'Limpieza' && (d.role === 'Cleaning' || d.role === 'Laundry')) ||
      (cat === 'Mecánica' && d.role === 'Mechanic') ||
      (cat === 'Electricidad' && d.role === 'Electrician') ||
      (cat === 'Pintura' && d.role === 'Paint')
    );
  }, [cat]);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>Categorías</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tags}>
        {CATEGORIES.map((c) => (
          <TagChip key={c} label={c} active={c === cat} onPress={() => setCat(c)} />
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => <ServiceCard item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  header: { padding: 16, paddingTop: 18 },
  title: { color: theme.colors.text, fontSize: 20, fontWeight: '800' },
  tags: { paddingHorizontal: 16, gap: 10 },
});
