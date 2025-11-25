// src/screens/SignupPage.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Keyboard,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { theme } from '../theme';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { setDoc, doc, serverTimestamp } from 'firebase/firestore';
import { auth, db, storage } from '../utils/firebaseConfig';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { launchImageLibrary } from 'react-native-image-picker';

export default function SignupPage({ navigation }: any) {
  const [role, setRole] = useState<'Cliente' | 'Prestador' | ''>('');
  const [name, setName] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [passConfirm, setPassConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const validateEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

  const pickImage = async () => {
    try {
      const res = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 1,
        includeBase64: false,
      });

      if (res.didCancel) return;
      const asset = res.assets && res.assets[0];
      if (asset && asset.uri) setPhotoUri(asset.uri);
    } catch (e) {
      console.warn('pickImage error', e);
      Alert.alert('Error', 'No se pudo seleccionar la imagen.');
    }
  };

  const uploadProfileImage = async (uri: string, uid: string) => {
    try {
      const resp = await fetch(uri);
      const blob = await resp.blob();
      const storageRef = ref(storage, `users/${uid}/profile.jpg`);
      await uploadBytes(storageRef, blob);
      const downloadURL = await getDownloadURL(storageRef);
      return downloadURL;
    } catch (err) {
      console.error('uploadProfileImage error', err);
      return null;
    }
  };

  const onSignUp = async () => {
    Keyboard.dismiss();
    if (!name.trim() || !email.trim() || !pass || !passConfirm || !role) {
      return Alert.alert('Datos incompletos', 'Por favor completa todos los campos obligatorios.');
    }
    if (!validateEmail(email.trim())) {
      return Alert.alert('Correo inválido', 'Ingresa un correo electrónico válido.');
    }
    if (pass.length < 6) {
      return Alert.alert('Contraseña débil', 'La contraseña debe tener al menos 6 caracteres.');
    }
    if (pass !== passConfirm) {
      return Alert.alert('Contraseñas', 'Las contraseñas no coinciden.');
    }

    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), pass);

      let photoURL: string | undefined = undefined;
      if (photoUri) {
        const dl = await uploadProfileImage(photoUri, cred.user.uid);
        if (dl) photoURL = dl;
      }

      await updateProfile(cred.user, { displayName: name.trim(), photoURL: photoURL });

      await setDoc(doc(db, 'users', cred.user.uid), {
        uid: cred.user.uid,
        name: name.trim(),
        email: email.trim(),
        role: role || 'Cliente',
        phone: phone.trim() || null,
        specialty: specialty.trim() || null,
        photoURL: photoURL || null,
        createdAt: serverTimestamp(),
      });

      Alert.alert('Registro exitoso', 'Tu cuenta ha sido creada correctamente.');

      if (role === 'Prestador') {
        navigation.replace('Dashboard');
      } else {
        navigation.replace('Category');
      }
    } catch (error: any) {
      console.error('SignUp error', error);
      const code = error.code || '';
      if (code.includes('auth/email-already-in-use')) {
        Alert.alert('Correo en uso', 'Ya existe una cuenta con este correo.');
      } else if (code.includes('auth/weak-password')) {
        Alert.alert('Contraseña débil', 'Usa una contraseña de al menos 6 caracteres.');
      } else {
        Alert.alert('Error', 'No se pudo crear la cuenta. Intenta nuevamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.select({ ios: 0, android: 20 })}
      >
        <ScrollView
          contentContainerStyle={styles.containerScroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.h1}>Inscríbete</Text>

          <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.pickText}>Seleccionar foto</Text>
              </View>
            )}
          </TouchableOpacity>

          <AppInput label="Nombre Completo" value={name} onChangeText={setName} placeholder="Tu nombre" />
          <AppInput label="Especialidad" value={specialty} onChangeText={setSpecialty} placeholder="Ej. Barbería" />
          <AppInput label="Correo" value={email} onChangeText={setEmail} placeholder="abc@email.com" keyboardType="email-address" />
          <AppInput label="Número de Teléfono" value={phone} onChangeText={setPhone} placeholder="+57 ..." keyboardType="phone-pad" />

          <Text style={styles.label}>Selecciona tu Rol</Text>
          <View style={styles.pickerBox}>
            <Picker
              selectedValue={role}
              onValueChange={(v) => setRole(v)}
              dropdownIconColor={theme.colors.text}
              style={{ color: theme.colors.text }}
            >
              <Picker.Item label="Selecciona..." value="" color={theme.colors.textDim} />
              <Picker.Item label="Cliente" value="Cliente" />
              <Picker.Item label="Prestador de Servicios" value="Prestador" />
            </Picker>
          </View>

          <AppInput label="Contraseña" value={pass} onChangeText={setPass} placeholder="••••••••" secureTextEntry />
          <AppInput label="Confirmar Contraseña" value={passConfirm} onChangeText={setPassConfirm} placeholder="••••••••" secureTextEntry />

          <View style={{ marginTop: 8, width: '100%' }}>
            {loading ? (
              <ActivityIndicator size="large" color={theme.colors.primary} />
            ) : (
              <AppButton title="Crear cuenta" onPress={onSignUp} />
            )}
          </View>

          <Text style={{ color: theme.colors.textDim, marginTop: 14, marginBottom: 40 }}>
            ¿Ya tienes cuenta? <Text style={styles.link} onPress={() => navigation.navigate('SignIn')}>Iniciar sesión</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  containerScroll: {
    flexGrow: 1,
    padding: 18,
    backgroundColor: theme.colors.bg,
    paddingBottom: 40, // espacio extra para que el botón no quede pegado/cortado
  },
  h1: { color: theme.colors.text, fontSize: 28, fontWeight: '800', marginBottom: 14 },
  label: { color: theme.colors.textDim, marginBottom: 6 },
  pickerBox: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    marginBottom: 16,
  },
  link: { color: theme.colors.primary, fontWeight: '700' },
  imagePicker: {
    alignSelf: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
  },
  pickText: { color: theme.colors.primary, fontWeight: '600' },
});
