import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import colors from '../constants/colors';
import spacing from '../constants/spacing';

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
    minHeight: 52,
    borderRadius: spacing.radiusLarge,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  primary: { backgroundColor: colors.forest },
  secondary: {
    backgroundColor: colors.leafLight,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  label: { textAlign: 'center' },
});
