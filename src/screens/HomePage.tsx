import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import AppButton from '../components/AppButton';
import { theme } from '../theme';

export default function HomePage({ navigation }: any) {
  return (
    <View style={styles.root}>
      <View style={styles.circle}>
        <Text style={styles.d}>D</Text>
      </View>
      <Text style={styles.title}>DeUna</Text>

      <View style={{ height: 18 }} />
      <AppButton title="Iniciar Sesión" onPress={() => navigation.navigate('SignIn')} style={{ width: '70%' }} />
      <View style={{ height: 12 }} />
      <AppButton title="Inscribirse" variant="ghost" onPress={() => navigation.navigate('SignUp')} style={{ width: '70%' }} />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f1417', alignItems: 'center', justifyContent: 'center' },
  circle: {
    width: 220, height: 220, borderRadius: 999, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
  },
  d: { fontSize: 110, color: theme.colors.primary, fontWeight: '900' },
  title: { color: theme.colors.text, fontSize: 36, fontWeight: '800', marginTop: 8 },
});
