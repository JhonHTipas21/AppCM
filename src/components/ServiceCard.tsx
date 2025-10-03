import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { theme } from '../theme';
import RatingStars from './RatingStars';

type Item = {
  id: string;
  name: string;
  role: string;
  photo: string;     // url local o remota
  rating: number;
  done: number;      // trabajos hechos
  priceHr: string;   // "$54/hr"
};

export default function ServiceCard({ item }: { item: Item }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.photo }} style={styles.photo} />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.role}>{item.role}</Text>

        <View style={styles.row}>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Calidad</Text>
            <RatingStars rating={item.rating} />
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Hechos</Text>
            <Text style={styles.statValue}>{item.done}</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Tarifa</Text>
            <Text style={styles.statValue}>{item.priceHr}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    flexDirection: 'row',
    padding: 10,
    marginBottom: 12,
  },
  photo: { width: 68, height: 68, borderRadius: theme.radius.md },
  name: { color: theme.colors.text, fontSize: 16, fontWeight: '700' },
  role: { color: theme.colors.textDim, marginTop: 2, marginBottom: 6 },
  row: { flexDirection: 'row', gap: 12 },
  stat: { minWidth: 70 },
  statLabel: { color: theme.colors.textDim, fontSize: 12 },
  statValue: { color: theme.colors.text, fontWeight: '700' },
});
