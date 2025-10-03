import React from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { theme } from '../theme';

type Props = { rating?: number; size?: number };

export default function RatingStars({ rating = 4.1, size = 18 }: Props) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;

  // Esto evita 'implicit any'
  const stars = Array.from({ length: 5 }, (_, i) => i);

  return (
    <View style={styles.row}>
      {stars.map((i) => {
        const name =
          i < full ? 'star' : i === full && half ? 'star-half-full' : 'star-outline';
        // Si en tu pack no existe 'star-half-full', usa 'star-half'
        return <Icon key={i} name={name} size={size} color={theme.colors.star} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});
