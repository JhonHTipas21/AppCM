import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '../theme';

type Props = {
  title: string;
  onPress?: () => void;
  style?: ViewStyle;
  variant?: 'primary' | 'ghost';
};

export default function AppButton({ title, onPress, style, variant = 'primary' }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.base,
        variant === 'primary' ? styles.primary : styles.ghost,
        style,
      ]}>
      <Text style={variant === 'primary' ? styles.tPrimary : styles.tGhost}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: theme.colors.primary,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  tPrimary: {
    color: '#0b0f12',
    fontWeight: '700',
    fontSize: 16,
  },
  tGhost: {
    color: theme.colors.primary,
    fontWeight: '700',
    fontSize: 16,
  },
});
