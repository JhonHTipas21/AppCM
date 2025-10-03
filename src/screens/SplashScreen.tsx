import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Home'), 1200);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <LinearGradient colors={['#0c1215', '#151d22']} style={styles.root}>
      <View style={styles.logo}>
        <Text style={styles.d}>D</Text>
      </View>
      <Text style={styles.brand}>DeUna</Text>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: {
    width: 120, height: 120, borderRadius: 999,
    backgroundColor: theme.colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  d: { color: '#0b0f12', fontSize: 72, fontWeight: '900' },
  brand: { color: theme.colors.text, fontSize: 28, fontWeight: '800', marginTop: 16 },
});
