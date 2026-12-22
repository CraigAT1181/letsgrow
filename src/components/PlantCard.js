import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import AppText from './AppText';
import Card from './Card';
import colors from '../constants/colors';
import spacing from '../constants/spacing';

export default function PlantCard({ plant, note, compact = false }) {
  return (
    <Card
      accessibilityLabel={`View ${plant.name} details`}
      onPress={() => router.push(`/plant/${plant.id}`)}
      style={[styles.card, compact && styles.compactCard]}
    >
      <View style={styles.row}>
        <View style={styles.emojiWrap}>
          <AppText style={styles.emoji}>{plant.emoji}</AppText>
        </View>
        <View style={styles.textBlock}>
          <AppText variant={compact ? 'cardTitle' : 'heading'}>{plant.name}</AppText>
          <AppText variant="caption" color={colors.textMuted}>
            {plant.category}
          </AppText>
          {note ? (
            <AppText variant="caption" color={colors.leaf} style={styles.note}>
              {note}
            </AppText>
          ) : null}
        </View>
        <AppText variant="heading" color={colors.leaf}>
          ›
        </AppText>
      </View>
      {!compact ? (
        <AppText color={colors.textMuted} style={styles.description}>
          {plant.description}
        </AppText>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  compactCard: { padding: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  emojiWrap: {
    width: 58,
    height: 58,
    borderRadius: spacing.radiusMedium,
    backgroundColor: colors.leafLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 30, lineHeight: 38 },
  textBlock: { flex: 1, gap: 2 },
  note: { marginTop: spacing.xs },
  description: { marginLeft: 66 },
});
