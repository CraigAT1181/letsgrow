import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../../components/AppText';
import Button from '../../../../components/Button';
import Card from '../../../../components/Card';
import PlantCard from '../../../../components/PlantCard';
import ScreenLayout from '../../../../components/ScreenLayout';
import colors from '../../../../constants/colors';
import spacing from '../../../../constants/spacing';
import plants from '../../../../data/plants';

const gardenPlants = plants.filter((plant) =>
  ['tomato', 'sunflower'].includes(plant.id),
);

export default function GardenScreen() {
  return (
    <ScreenLayout title="My Garden" contentStyle={styles.content}>
      <View style={styles.welcome}>
        <AppText variant="title">Hi, gardener! 🌼</AppText>
        <AppText variant="supporting" color={colors.textMuted}>
          Your little garden adventure starts right here.
        </AppText>
      </View>

      <View
        accessible
        accessibilityLabel="A sunny garden bed with a sunflower and young seedlings"
        style={styles.gardenArt}
      >
        <View style={styles.sun}>
          <AppText style={styles.sunEmoji}>☀️</AppText>
        </View>
        <AppText style={styles.cloud}>☁️</AppText>
        <View style={styles.artLabel}>
          <AppText variant="label" color={colors.forest}>
            LITTLE THINGS GROW HERE
          </AppText>
        </View>
        <View style={styles.gardenBed}>
          <View style={styles.plantSmall}>
            <AppText style={styles.sproutEmoji}>🌱</AppText>
          </View>
          <View style={styles.plantTall}>
            <AppText style={styles.flowerEmoji}>🌻</AppText>
          </View>
          <View style={styles.plantSmall}>
            <AppText style={styles.sproutEmoji}>🌿</AppText>
          </View>
        </View>
      </View>

      <Card style={styles.progressCard}>
        <View style={styles.progressIcon}>
          <AppText style={styles.progressEmoji}>✨</AppText>
        </View>
        <View style={styles.progressCopy}>
          <View style={styles.progressHeading}>
            <AppText variant="cardTitle">Your garden story</AppText>
            <View style={styles.progressBadge}>
              <AppText variant="label" color={colors.forest}>
                NEW
              </AppText>
            </View>
          </View>
          <AppText variant="supporting" color={colors.textMuted}>
            Every garden begins with a little curiosity.
          </AppText>
        </View>
      </Card>

      <View style={styles.sectionHeading}>
        <View>
          <AppText variant="heading">Growing in your garden</AppText>
          <AppText variant="caption" color={colors.textMuted}>
            A couple of sample plants to explore
          </AppText>
        </View>
        <View style={styles.plantCount}>
          <AppText variant="label" color={colors.forest}>
            {gardenPlants.length} PLANTS
          </AppText>
        </View>
      </View>

      <View style={styles.plantList}>
        {gardenPlants.map((plant) => (
          <PlantCard
            key={plant.id}
            plant={plant}
            note="Preview plant"
            compact
          />
        ))}
      </View>

      <Button onPress={() => router.push('/discover')}>
        🌼 Discover more plants
      </Button>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg },
  welcome: { gap: spacing.xs },
  gardenArt: {
    height: 156,
    overflow: 'hidden',
    position: 'relative',
    borderRadius: spacing.radiusXLarge,
    backgroundColor: colors.sky,
    borderWidth: 1,
    borderColor: colors.surfaceRaised,
    padding: spacing.lg,
  },
  sun: {
    position: 'absolute',
    top: 18,
    right: 22,
    width: 42,
    height: 42,
    borderRadius: spacing.radiusPill,
    backgroundColor: colors.sun,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sunEmoji: { fontSize: 24, lineHeight: 30 },
  cloud: { position: 'absolute', top: 49, right: 78, fontSize: 24 },
  artLabel: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.radiusPill,
    backgroundColor: colors.surface,
  },
  gardenBed: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: 12,
    height: 74,
    borderRadius: spacing.radiusLarge,
    backgroundColor: colors.soil,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-evenly',
    paddingHorizontal: spacing.xl,
  },
  plantSmall: { marginBottom: 22 },
  plantTall: { marginBottom: 18 },
  sproutEmoji: { fontSize: 36, lineHeight: 44 },
  flowerEmoji: { fontSize: 54, lineHeight: 64 },
  progressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.lavender,
    borderColor: colors.lavender,
  },
  progressIcon: {
    width: 48,
    height: 48,
    borderRadius: spacing.radiusMedium,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressEmoji: { fontSize: 25, lineHeight: 32 },
  progressCopy: { flex: 1, gap: spacing.xs },
  progressHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  progressBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: spacing.radiusPill,
    backgroundColor: colors.surface,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  plantCount: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.radiusPill,
    backgroundColor: colors.leafLight,
  },
  plantList: { gap: spacing.md },
});
