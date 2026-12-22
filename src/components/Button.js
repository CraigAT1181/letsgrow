import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import colors from '../constants/colors';
import spacing from '../constants/spacing';
import shadows from '../constants/shadows';

export default function Button({
  children,
  onPress,
  variant = 'primary',
  style,
  accessibilityLabel,
}) {
  const secondary = variant === 'secondary';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary ? styles.secondary : styles.primary,
        !secondary && shadows.button,
        pressed && styles.pressed,
        style,
      ]}
    >
      <AppText
        variant="button"
        color={secondary ? colors.forest : colors.white}
        style={styles.label}
      >
        {children}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: spacing.buttonMinHeight,
    borderRadius: spacing.radiusPill,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  primary: { backgroundColor: colors.forest },
  secondary: {
    backgroundColor: colors.surfaceTint,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  label: { textAlign: 'center' },
});
