import { MD3DarkTheme, configureFonts, MD3Theme } from 'react-native-paper';
import { Platform } from 'react-native';

const fontConfig = {
  displayLarge: {
    fontFamily: Platform.select({ ios: 'System', android: 'System', default: 'System' }),
    fontWeight: '700' as const,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: 0,
  },
  titleLarge: {
    fontFamily: Platform.select({ ios: 'System', android: 'System', default: 'System' }),
    fontWeight: '600' as const,
    fontSize: 22,
    lineHeight: 26,
    letterSpacing: 0.15,
  },
};

// Royal Blue Matte Finish - Deep, rich blue as base color
const royalBlueMatte = '#1E3A8A'; // Deep royal blue
const royalBlueLight = '#3B82F6'; // Lighter royal blue for accents
const royalBlueDark = '#1E40AF'; // Darker shade

// Complementary colors
const accentGold = '#F59E0B'; // Gold/amber for highlights
const accentTeal = '#14B8A6'; // Teal for secondary accents

// Dark theme colors
const backgroundDark = '#0A0E27'; // Very dark blue-black
const surfaceDark = '#1A1F3A'; // Dark blue-gray surface
const surfaceElevated = '#252B47'; // Elevated surfaces

export const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: royalBlueMatte,
    primaryContainer: royalBlueDark,
    secondary: accentGold,
    secondaryContainer: '#FCD34D',
    tertiary: accentTeal,
    background: backgroundDark,
    surface: surfaceDark,
    surfaceVariant: surfaceElevated,
    error: '#EF4444',
    errorContainer: '#7F1D1D',
    onPrimary: '#FFFFFF',
    onPrimaryContainer: '#DBEAFE',
    onSecondary: '#000000',
    onSecondaryContainer: '#78350F',
    onBackground: '#F3F4F6',
    onSurface: '#E5E7EB',
    onSurfaceVariant: '#D1D5DB',
    onError: '#FFFFFF',
    outline: '#3B82F6',
    outlineVariant: '#1E40AF',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: '#E5E7EB',
    inverseOnSurface: '#1A1F3A',
    inversePrimary: royalBlueMatte,
  },
  fonts: configureFonts({ config: fontConfig }),
};

// Export theme colors for use in components
export const themeColors = {
  royalBlue: royalBlueMatte,
  royalBlueMatte,
  royalBlueLight,
  royalBlueDark,
  accentGold,
  accentTeal,
  backgroundDark,
  surfaceDark,
  surfaceElevated,
};


