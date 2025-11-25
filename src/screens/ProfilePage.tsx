// src/screens/ProfilePage.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import AppButton from '../components/AppButton';
import { theme } from '../theme';
import { auth, db, storage } from '../utils/firebaseConfig';
import { signOut, updateProfile } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { launchImageLibrary } from 'react-native-image-picker';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function ProfilePage({ navigation }: any) {
  const [userDoc, setUserDoc] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const load = async () => {
      const u = auth.currentUser;
      if (!u) return;
      setLoading(true);
      try {
        const snap = await getDoc(doc(db, 'users', u.uid));
        if (snap.exists()) setUserDoc(snap.data());
        else setUserDoc({ name: u.displayName, email: u.email, photoURL: u.photoURL });
      } catch (e) {
        console.warn('load profile', e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const pickAndUpload = async () => {
    try {
      const res = await launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 });
      if (res.didCancel) return;
      const asset = res.assets && res.assets[0];
      if (!asset || !asset.uri) return;
      setUploading(true);

      // subir imagen
      const resp = await fetch(asset.uri);
      const blob = await resp.blob();
      const storageRef = ref(storage, `users/${auth.currentUser?.uid}/profile.jpg`);
      await uploadBytes(storageRef, blob);
      const downloadURL = await getDownloadURL(storageRef);

      // actualizar auth profile y firestore doc
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, { photoURL: downloadURL });
      }
      await updateDoc(doc(db, 'users', auth.currentUser!.uid), { photoURL: downloadURL });

      setUserDoc((p: any) => ({ ...(p || {}), photoURL: downloadURL }));
      Alert.alert('Foto actualizada', 'Tu foto de perfil fue actualizada correctamente.');
    } catch (e) {
      console.error('pickAndUpload', e);
      Alert.alert('Error', 'No se pudo actualizar la foto.');
    } finally {
      setUploading(false);
    }
  };

  const onLogout = async () => {
    try {
      await AsyncStorage.removeItem('@deuna_remember_email');
      await AsyncStorage.removeItem('@deuna_user');
      await signOut(auth);
      navigation.replace('SignIn');
    } catch (e) {
      console.warn('logout', e);
    }
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} style={{ flex: 1 }} />;

  const u = userDoc || {};
  return (
    <View style={styles.root}>
      <View style={{ alignItems: 'center', marginTop: 24 }}>
        {u.photoURL ? (
          <Image source={{ uri: u.photoURL }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}><Text style={{ color: theme.colors.textDim }}>Sin foto</Text></View>
        )}
      </View>

      <TouchableOpacity onPress={pickAndUpload} style={{ alignSelf: 'center', marginTop: 12 }}>
        {uploading ? (
          <ActivityIndicator color={theme.colors.primary} />
        ) : (
          <Text style={{ color: theme.colors.primary, fontWeight: '700' }}>Cambiar foto</Text>
        )}
      </TouchableOpacity>

      <View style={{ marginTop: 24, paddingHorizontal: 18 }}>
        <Text style={styles.label}>Nombre</Text>
        <Text style={styles.value}>{u.name || auth.currentUser?.displayName || '—'}</Text>

        <Text style={[styles.label, { marginTop: 12 }]}>Correo</Text>
        <Text style={styles.value}>{u.email || auth.currentUser?.email}</Text>

        <Text style={[styles.label, { marginTop: 12 }]}>Rol</Text>
        <Text style={styles.value}>{u.role || '—'}</Text>
      </View>

      <View style={{ marginTop: 36, paddingHorizontal: 18 }}>
        <AppButton title="Cerrar sesión" onPress={onLogout} variant="ghost" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  avatar: { width: 120, height: 120, borderRadius: 80, alignSelf: 'center', borderWidth: 2, borderColor: theme.colors.primary },
  avatarPlaceholder: {
    width: 120, height: 120, borderRadius: 80, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center', alignSelf: 'center',
  },
  label: { color: theme.colors.textDim, fontSize: 12 },
  value: { color: theme.colors.text, fontSize: 16, fontWeight: '700' },
});
