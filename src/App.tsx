// src/App.tsx
import React, { useEffect, useState } from 'react';
import { StatusBar, ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import RootNavigator from './navigation/RootNavigator';
import { theme } from './theme';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from './utils/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

export default function App() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<any>(null); // firebase auth user
  const [userDoc, setUserDoc] = useState<any>(null); // firestore document with role, etc.

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        try {
          const snap = await getDoc(doc(db, 'users', u.uid));
          if (snap.exists()) {
            setUserDoc(snap.data());
          } else {
            setUserDoc(null);
          }
        } catch (err) {
          console.warn('Error fetching user doc:', err);
          setUserDoc(null);
        }
      } else {
        setUserDoc(null);
      }
      if (initializing) setInitializing(false);
    });

    return unsubscribe;
  }, []);

  if (initializing) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.bg }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.bg} />
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
        <RootNavigator isLogged={!!user} userRole={userDoc?.role} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
