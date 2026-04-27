// Premium dark theme color palette
export const colors = {
  // Backgrounds
  background: '#0A0A0F',
  backgroundSecondary: '#12121A',
  backgroundTertiary: '#1A1A26',
  card: '#16161F',
  cardElevated: '#1E1E2A',

  // Surfaces
  surface: '#1C1C28',
  surfaceHover: '#242434',
  surfaceBorder: '#2A2A3C',

  // Primary gradient
  primary: '#6C5CE7',
  primaryLight: '#A29BFE',
  primaryDark: '#4834D4',

  // Accent
  accent: '#00CEC9',
  accentLight: '#55EFC4',

  // Status colors
  success: '#00B894',
  successBg: 'rgba(0, 184, 148, 0.12)',
  warning: '#FDCB6E',
  warningBg: 'rgba(253, 203, 110, 0.12)',
  error: '#FF6B6B',
  errorBg: 'rgba(255, 107, 107, 0.12)',
  pending: '#74B9FF',
  pendingBg: 'rgba(116, 185, 255, 0.12)',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0B8',
  textTertiary: '#6B6B80',
  textInverse: '#0A0A0F',

  // Borders
  border: '#2A2A3C',
  borderLight: '#3A3A50',

  // Special
  gradient1: '#6C5CE7',
  gradient2: '#A29BFE',
  gradient3: '#00CEC9',
  overlay: 'rgba(0, 0, 0, 0.6)',
  shadow: 'rgba(0, 0, 0, 0.3)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  round: 999,
};

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  display: 40,
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};
