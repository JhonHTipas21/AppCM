import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Pressable, Dimensions } from 'react-native';
import { theme } from '../theme';
import OrderPlaced from '../components/OrderPlaced';

const PLANS = [
  { id: 'p1', name: 'Básico', price: '20.000 COP', desc: ['Corte clásico o arreglo de barba.', 'Revisión de estilo incluida.'] },
  { id: 'p2', name: 'Corte de barba', price: '35.000 COP', desc: ['Corte moderno', 'Masaje facial ligero'] },
  { id: 'p3', name: 'Premium', price: '60.000 COP', desc: ['Corte + Barba + Cejas', 'Toalla caliente'] },
];

export default function DetailPage({ route }: any) {
  const [ok, setOk] = useState(false);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1582121399408-4a83a7e5a0a2?w=1200' }}
        style={{ width: '100%', height: 220 }}
      />
      <View style={{ padding: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
          <Image source={{ uri: 'https://i.pravatar.cc/120?img=12' }} style={{ width: 42, height: 42, borderRadius: 999, marginRight: 10 }} />
          <View>
            <Text style={{ color: theme.colors.text, fontWeight: '800' }}>Stiven Hernandez</Text>
            <Text style={{ color: theme.colors.textDim }}>Cali - Valle del cauca</Text>
          </View>
        </View>

        <Text style={styles.p}>
          ¡Hola! Soy tu barbero de confianza y estoy aquí para ayudarte a lucir siempre impecable...
        </Text>

        <Text style={styles.h2}>PLANES</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {PLANS.map((p) => (
            <View key={p.id} style={styles.plan}>
              <Text style={styles.planTitle}>☆ {p.name}</Text>
              {p.desc.map((d, i) => (
                <Text key={i} style={styles.planItem}>- {d}</Text>
              ))}
              <Text style={styles.price}>{p.price}</Text>

              <Pressable onPress={() => setOk(true)} style={styles.buy}>
                <Text style={{ color: '#0b0f12', fontWeight: '800' }}>Buy</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
      </View>

      <OrderPlaced visible={ok} onClose={() => setOk(false)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  p: { color: theme.colors.text, lineHeight: 20, marginBottom: 14 },
  h2: { color: theme.colors.text, fontWeight: '800', marginBottom: 10 },
  plan: {
    width: Dimensions.get('window').width * 0.7,
    backgroundColor: theme.colors.card,
    borderWidth: 1, borderColor: theme.colors.border,
    borderRadius: theme.radius.lg, padding: 16, marginRight: 12,
  },
  planTitle: { color: theme.colors.text, fontWeight: '800', marginBottom: 8 },
  planItem: { color: theme.colors.text, marginBottom: 4 },
  price: { color: theme.colors.textDim, marginTop: 8, marginBottom: 8 },
  buy: { backgroundColor: theme.colors.primary, borderRadius: theme.radius.md, paddingVertical: 10, alignItems: 'center' },
});
