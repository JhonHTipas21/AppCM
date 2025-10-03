import { colors } from './colors';

export const theme = {
  colors,
  spacing: (n: number) => n * 8,
  radius: {
    sm: 8,
    md: 14,
    lg: 22,
    xl: 28,
  },
};
export type Theme = typeof theme;
