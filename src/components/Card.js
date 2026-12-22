import { Pressable, StyleSheet, View } from 'react-native';
import colors from '../constants/colors';
import spacing from '../constants/spacing';
import shadows from '../constants/shadows';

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
    borderRadius: spacing.radiusLarge,
    padding: spacing.cardPadding,
    ...shadows.card,
  },
  pressed: { opacity: 0.8 },
});
