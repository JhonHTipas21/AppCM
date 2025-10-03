import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { theme } from '../theme';

const ITEMS = [
  { id: 'c1', name: 'Jhon', last: '¿Cómo vas?' },
  { id: 'c2', name: 'Isa', last: '¡Gracias!' },
];

export default function MessagesPage({ navigation }: any) {
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <FlatList
        data={ITEMS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => navigation.navigate('Chat', { chatId: item.id })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.last}>{item.last}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  row: { backgroundColor: theme.colors.card, borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.lg, padding: 12 },
  name: { color: theme.colors.text, fontWeight: '800' },
  last: { color: theme.colors.textDim, marginTop: 4 },
});
