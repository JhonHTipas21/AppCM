import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

type Props = { label: string; active?: boolean; onPress?: () => void };

export default function TagChip({ label, active, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.base, active && styles.active]}>
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: 10,
  },
  active: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  text: { color: theme.colors.textDim, fontWeight: '600' },
  textActive: { color: '#0b0f12' },
});
