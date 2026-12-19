import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import AppText from './AppText';
import Card from './Card';
import colors from '../constants/colors';
import spacing from '../constants/spacing';

export default function PlantCard({ plant, note }) {
  return (
    <Card
      accessibilityLabel={`View ${plant.name} details`}
      onPress={() => router.push(`/plant/${plant.id}`)}
      style={styles.card}
    >
      <View style={styles.row}>
        <View style={styles.emojiWrap}>
          <AppText style={styles.emoji}>{plant.emoji}</AppText>
        </View>
        <View style={styles.textBlock}>
          <AppText variant="heading">{plant.name}</AppText>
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
      <AppText color={colors.textMuted} style={styles.description}>
        {plant.description}
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  emojiWrap: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: colors.leafLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 30, lineHeight: 38 },
  textBlock: { flex: 1, gap: 2 },
  note: { marginTop: spacing.xs },
  description: { marginLeft: 66 },
});
