/**
 * Raket design tokens.
 * Single source of truth for color, spacing, radius, and typography.
 * Import this instead of hardcoding hex values / pixel numbers in screens.
 */

export const colors = {
  // Brand (built from the sage green already used across the app)
  primary: "#859581",
  primaryDark: "#5F6F58",
  primaryLight: "#E8EDE6",
  primaryTint: "#F0F7EF",

  // Feedback
  success: "#2F8132",
  successBg: "#DDEFDC",
  warning: "#A9720F",
  warningBg: "#F5E6C4",
  danger: "#C0392B",
  dangerBg: "#FBE3E1",
  info: "#1D4ED8",
  infoBg: "#DBEAFE",

  // Neutrals
  text: "#1A1A1A",
  textSecondary: "#4B4B4B",
  textMuted: "#8B8B8B",
  textDisabled: "#ACACAC",
  border: "#E0E0E0",
  borderStrong: "#D1D1D1",
  surface: "#FFFFFF",
  surfaceAlt: "#F5F5F5",
  background: "#FFFFFF",
  overlay: "rgba(0,0,0,0.4)",
  black: "#000000",
  white: "#FFFFFF",

  facebook: "#1877F2",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 40,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export const typography = {
  fontFamily: {
    regular: "Poppins_400Regular",
    bold: "Poppins_700Bold",
  },
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    display: 36,
  },
} as const;

export const shadow = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  raised: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
} as const;

const theme = { colors, spacing, radius, typography, shadow };
export default theme;
