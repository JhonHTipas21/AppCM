import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, Image, TextInput, StyleSheet, Pressable } from 'react-native';
import { theme } from '../theme';

const USERS = [
  { id: 'u1', name: 'Jhon', email: 'jhon@gmail.com', avatar: 'https://i.pravatar.cc/120?img=1' },
  { id: 'u2', name: 'Isa', email: 'isa@gmail.com', avatar: 'https://i.pravatar.cc/120?img=5' },
  { id: 'u3', name: 'Alex', email: 'alex@gmail.com', avatar: 'https://i.pravatar.cc/120?img=10' },
];

export default function AllUsersPage({ navigation }: any) {
  const [q, setQ] = useState('');

  const data = useMemo(() => {
    if (!q) return USERS;
    const s = q.toLowerCase();
    return USERS.filter(u => u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s));
  }, [q]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <View style={{ padding: 16 }}>
        <Text style={styles.title}>Añadir amigos al chat</Text>
        <TextInput
          placeholder="Ingrese el nombre a buscar"
          placeholderTextColor={theme.colors.textDim}
          value={q}
          onChangeText={setQ}
          style={styles.search}
        />
      </View>

      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => navigation.navigate('Chat', { userId: item.id })}
          >
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { color: theme.colors.text, fontWeight: '800', fontSize: 16, marginBottom: 12 },
  search: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1, borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    color: theme.colors.text,
    paddingHorizontal: 14, paddingVertical: 10,
  },
  row: {
    backgroundColor: theme.colors.card,
    borderWidth: 1, borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    padding: 12, flexDirection: 'row', alignItems: 'center'
  },
  avatar: { width: 42, height: 42, borderRadius: 999, marginRight: 12 },
  name: { color: theme.colors.text, fontWeight: '700' },
  email: { color: theme.colors.textDim, marginTop: 3 },
});
