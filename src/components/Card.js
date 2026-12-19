import { Pressable, StyleSheet, View } from 'react-native';
import colors from '../constants/colors';
import spacing from '../constants/spacing';

export default function Card({ children, onPress, style, accessibilityLabel }) {
  const Container = onPress ? Pressable : View;

  return (
    <Container
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={
        onPress
          ? ({ pressed }) => [styles.card, pressed && styles.pressed, style]
          : [styles.card, style]
      }
    >
      {children}
    </Container>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: spacing.radiusMedium,
    padding: spacing.lg,
  },
  pressed: { opacity: 0.8 },
});
