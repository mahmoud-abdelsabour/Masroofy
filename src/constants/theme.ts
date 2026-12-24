/** Color tokens from docs/design/claude-design-prompt.md. Screens use these, never raw hex values. */
export const Colors = {
  light: {
    background: '#F2F2F7',
    surface: '#FFFFFF',
    textPrimary: '#111114',
    textSecondary: '#5F5F66',
    accent: '#0B6B75',
  },
  dark: {
    background: '#000000',
    surface: '#1C1C1E',
    textPrimary: '#F5F5F7',
    textSecondary: '#A1A1A8',
    accent: '#5CC8D4',
  },
} as const;

export type ThemeColors = (typeof Colors)[keyof typeof Colors];
