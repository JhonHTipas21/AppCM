import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { theme } from '../theme';

export default function SignupPage({ navigation }: any) {
  const [role, setRole] = useState<'Cliente' | 'Prestador' | ''>('');

  return (
    <View style={styles.root}>
      <Text style={styles.h1}>Inscríbete</Text>

      <AppInput label="Nombre Completo" placeholder="Tu nombre" />
      <AppInput label="Especialidad" placeholder="Ej. Barbería" />
      <AppInput label="Correo" placeholder="abc@email.com" keyboardType="email-address" />
      <AppInput label="Número de Teléfono" placeholder="+57 ..." keyboardType="phone-pad" />

      <Text style={styles.label}>Selecciona tu Rol</Text>
      <View style={styles.pickerBox}>
        <Picker
          selectedValue={role}
          onValueChange={(v) => setRole(v)}
          dropdownIconColor={theme.colors.text}
          style={{ color: theme.colors.text }}>
          <Picker.Item label="Selecciona..." value="" color={theme.colors.textDim} />
          <Picker.Item label="Cliente" value="Cliente" />
          <Picker.Item label="Prestador de Servicios" value="Prestador" />
        </Picker>
      </View>

      <AppInput label="Contraseña" placeholder="••••••••" secureTextEntry />
      <AppInput label="Confirmar Contraseña" placeholder="••••••••" secureTextEntry />

      <AppButton title="Crear cuenta" onPress={() => navigation.replace('Category')} />
      <Text style={{ color: theme.colors.textDim, marginTop: 14 }}>
        ¿Ya tienes cuenta? <Text style={styles.link} onPress={() => navigation.navigate('SignIn')}>Iniciar sesión</Text>
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.bg, padding: 18 },
  h1: { color: theme.colors.text, fontSize: 22, fontWeight: '800', marginBottom: 14 },
  label: { color: theme.colors.textDim, marginBottom: 6 },
  pickerBox: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1, borderColor: theme.colors.border,
    borderRadius: theme.radius.md, marginBottom: 16,
  },
  link: { color: theme.colors.primary, fontWeight: '700' },
});
