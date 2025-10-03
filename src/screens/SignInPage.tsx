import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, TouchableOpacity } from 'react-native';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { theme } from '../theme';

export default function SignInPage({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [remember, setRemember] = useState(true);

  return (
    <View style={styles.root}>
      <Text style={styles.h1}>Iniciar Sesión</Text>

      <AppInput label="Correo" value={email} onChangeText={setEmail} placeholder="abc@email.com" />
      <AppInput label="Contraseña" value={pass} onChangeText={setPass} secureTextEntry placeholder="••••••••" />

      <View style={styles.row}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Switch value={remember} onValueChange={setRemember} trackColor={{ true: theme.colors.primary }} />
          <Text style={styles.dim}>Recordar</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Verification')}>
          <Text style={styles.link}>¿Olvidaste tu contraseña?</Text>
        </TouchableOpacity>
      </View>

      <AppButton title="Iniciar sesión" onPress={() => navigation.replace('Category')} />
      <Text style={{ color: theme.colors.textDim, marginTop: 14 }}>
        ¿No tienes cuenta? <Text style={styles.link} onPress={() => navigation.navigate('SignUp')}>Inscríbete</Text>
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.bg, padding: 18 },
  h1: { color: theme.colors.text, fontSize: 22, fontWeight: '800', marginBottom: 14 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  dim: { color: theme.colors.textDim },
  link: { color: theme.colors.primary, fontWeight: '700' },
});
