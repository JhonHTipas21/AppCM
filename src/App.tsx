// src/App.tsx
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import RootNavigator from './navigation/RootNavigator';
import { theme } from './theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.bg} />
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
        <RootNavigator />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
