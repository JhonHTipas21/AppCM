// src/screens/SignInPage.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Switch,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { theme } from '../theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../utils/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

export default function SignInPage({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // cargar email guardado y/o sesión previa
    (async () => {
      try {
        const savedEmail = await AsyncStorage.getItem('@deuna_remember_email');
        if (savedEmail) setEmail(savedEmail);

        // si ya hay user guardado, redirigimos (App.tsx tambien lo hará al cargar)
        const s = await AsyncStorage.getItem('@deuna_user');
        if (s) {
          const parsed = JSON.parse(s);
          // si tiene role, navegar según role
          const role = parsed?.role;
          if (role === 'Prestador') navigation.replace('Dashboard');
          else navigation.replace('Category');
        }
      } catch (e) {
        console.warn('SignIn: error reading storage', e);
      }
    })();
  }, []);

  const validateEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

  const onLoginPress = async () => {
    Keyboard.dismiss();

    if (!email.trim() || !pass) {
      return Alert.alert('Datos incompletos', 'Por favor ingresa correo y contraseña.');
    }
    if (!validateEmail(email)) {
      return Alert.alert('Correo inválido', 'Por favor ingresa un correo electrónico válido.');
    }

    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), pass);
      const user = cred.user;

      // Intentamos leer role desde Firestore
      let role: string | null = null;
      try {
        const snap = await getDoc(doc(db, 'users', user.uid));
        if (snap.exists()) {
          const data = snap.data();
          role = data?.role || null;
        }
      } catch (err) {
        console.warn('SignIn: error reading user doc', err);
      }

      // Guardar sesión en AsyncStorage
      await AsyncStorage.setItem('@deuna_user', JSON.stringify({ uid: user.uid, email: user.email, role }));

      // Guardar correo si marked remember
      if (remember) {
        await AsyncStorage.setItem('@deuna_remember_email', email.trim());
      } else {
        await AsyncStorage.removeItem('@deuna_remember_email');
      }

      // Redirección por rol (B)
      if (role === 'Prestador') {
        navigation.replace('Dashboard');
      } else {
        navigation.replace('Category');
      }
    } catch (error: any) {
      console.log('Error en login:', error);
      const code = error?.code || '';
      if (code.includes('auth/user-not-found') || code.includes('auth/wrong-password')) {
        Alert.alert('Credenciales incorrectas', 'Correo o contraseña incorrectos.');
      } else if (code.includes('auth/invalid-email')) {
        Alert.alert('Correo inválido', 'Ingresa un correo válido.');
      } else if (code.includes('auth/too-many-requests')) {
        Alert.alert('Acceso bloqueado', 'Demasiados intentos. Intenta más tarde.');
      } else {
        Alert.alert('Error', 'No se pudo iniciar sesión. Intenta de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      <Text style={styles.h1}>Iniciar Sesión</Text>

      <AppInput
        label="Correo"
        value={email}
        onChangeText={setEmail}
        placeholder="abc@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <AppInput
        label="Contraseña"
        value={pass}
        onChangeText={setPass}
        secureTextEntry
        placeholder="••••••••"
      />

      <View style={styles.row}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Switch value={remember} onValueChange={setRemember} trackColor={{ true: theme.colors.primary }} />
          <Text style={styles.dim}>Recordar</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('Verification')}>
          <Text style={styles.link}>¿Olvidaste tu contraseña?</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginVertical: 6 }}>
        {loading ? (
          <ActivityIndicator size="large" color={theme.colors.primary} />
        ) : (
          <AppButton title="Iniciar sesión" onPress={onLoginPress} />
        )}
      </View>

      <Text style={{ color: theme.colors.textDim, marginTop: 14 }}>
        ¿No tienes cuenta?{' '}
        <Text style={styles.link} onPress={() => navigation.navigate('SignUp')}>
          Inscríbete
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.bg, padding: 18 },
  h1: { color: theme.colors.text, fontSize: 22, fontWeight: '800', marginBottom: 14 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  dim: { color: theme.colors.textDim },
  link: { color: theme.colors.primary, fontWeight: '700' },
});
