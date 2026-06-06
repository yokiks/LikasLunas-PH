import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Enhanced color palette with nature-inspired tones
export const colors = {
  // Primary green shades
  primary: {
    900: '#1B5E20',
    800: '#2E7D32',
    700: '#388E3C',
    600: '#43A047',
    500: '#4CAF50',
    400: '#66BB6A',
    300: '#81C784',
    200: '#A5D6A7',
    100: '#C8E6C9',
    50: '#E8F5E9',
  },
  
  // Earthy/beige tones
  earth: {
    900: '#4A3728',
    800: '#6B5344',
    700: '#8B7355',
    600: '#B8A586',
    500: '#C4B5A0',
    400: '#D4CEC0',
    300: '#E8E3D3',
    200: '#EEEBE0',
    100: '#F5F5DC',
    50: '#FAFAF8',
  },
  
  // Neutral colors
  gray: {
    900: '#1F2D24',
    800: '#2D3E3C',
    700: '#455A57',
    600: '#68807D',
    500: '#7C8C89',
    400: '#9BA19E',
    300: '#C4CCC9',
    200: '#E3E8E6',
    100: '#F0F4F2',
    50: '#F8FAFA',
  },
  
  // Status colors
  status: {
    success: '#4CAF50',
    warning: '#F9A825',
    danger: '#C62828',
    info: '#2196F3',
  },
  
  // Semantic colors
  background: '#F5F5DC',
  surface: '#FFFFFF',
  text: '#1F2D24',
  textSecondary: '#68807D',
  textTertiary: '#9BA19E',
  border: '#E3E8E6',
  divider: '#EEEBE0',
  overlay: 'rgba(31, 45, 36, 0.5)',
};

// Enhanced shadows with multiple levels
export const shadows = {
  none: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 12,
  },
};

// Responsive spacing system
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  normal: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  
  // Shortcuts
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
};

// Responsive sizing
export const responsive = {
  screenWidth: width,
  screenHeight: height,
  isSmallDevice: width < 375,
  isMediumDevice: width >= 375 && width < 768,
  isLargeDevice: width >= 768,
  
  // Adaptive font sizes
  fontSizeXs: width < 375 ? 12 : 14,
  fontSizeSm: width < 375 ? 13 : 15,
  fontSizeMd: width < 375 ? 14 : 16,
  fontSizeLg: width < 375 ? 16 : 18,
  fontSizeXl: width < 375 ? 18 : 20,
  fontSizeXxl: width < 375 ? 22 : 24,
  fontSizeTitle: width < 375 ? 24 : 28,
  fontSizeHero: width < 375 ? 32 : 36,
};

// Typography system
export const typography = {
  heroTitle: {
    fontSize: responsive.fontSizeHero,
    fontWeight: '900',
    lineHeight: responsive.fontSizeHero * 1.2,
    color: colors.primary[900],
  },
  screenTitle: {
    fontSize: responsive.fontSizeTitle,
    fontWeight: '800',
    lineHeight: responsive.fontSizeTitle * 1.2,
    color: colors.primary[900],
  },
  sectionTitle: {
    fontSize: responsive.fontSizeXl,
    fontWeight: '700',
    lineHeight: responsive.fontSizeXl * 1.3,
    color: colors.gray[900],
  },
  cardTitle: {
    fontSize: responsive.fontSizeLg,
    fontWeight: '600',
    lineHeight: responsive.fontSizeLg * 1.3,
    color: colors.gray[900],
  },
  body: {
    fontSize: responsive.fontSizeMd,
    fontWeight: '400',
    lineHeight: responsive.fontSizeMd * 1.5,
    color: colors.text,
  },
  bodySecondary: {
    fontSize: responsive.fontSizeMd,
    fontWeight: '400',
    lineHeight: responsive.fontSizeMd * 1.5,
    color: colors.textSecondary,
  },
  caption: {
    fontSize: responsive.fontSizeSm,
    fontWeight: '400',
    lineHeight: responsive.fontSizeSm * 1.4,
    color: colors.textSecondary,
  },
  small: {
    fontSize: responsive.fontSizeXs,
    fontWeight: '400',
    lineHeight: responsive.fontSizeXs * 1.4,
    color: colors.textTertiary,
  },
};

// Border radius system
export const radius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
};

// Common card style
export const cardStyle = {
  backgroundColor: colors.surface,
  borderRadius: radius.lg,
  ...shadows.small,
  overflow: 'hidden',
};

// Buttons
export const buttons = {
  primary: {
    backgroundColor: colors.primary[600],
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.soft,
  },
  primaryOutline: {
    borderWidth: 2,
    borderColor: colors.primary[600],
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg - 2,
    paddingVertical: spacing.md - 2,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondary: {
    backgroundColor: colors.earth[100],
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
};

// Skeleton for backward compatibility
export const shadow = shadows.medium;
