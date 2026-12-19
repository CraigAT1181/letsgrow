import { StyleSheet, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import AppText from "../../../components/AppText";
import Card from "../../../components/Card";
import ScreenLayout from "../../../components/ScreenLayout";
import colors from "../../../constants/colors";
import spacing from "../../../constants/spacing";
import { getPlantById } from "../../../data/plants";

export default function PlantDetailsScreen() {
  const { plantId } = useLocalSearchParams();
  const plant = getPlantById(Array.isArray(plantId) ? plantId[0] : plantId);

  if (!plant) {
    return (
      <ScreenLayout title="Plant Details" mode="context">
        <AppText variant="title">Plant not found</AppText>
        <AppText color={colors.textMuted}>
          This sample plant is not in the preview collection.
        </AppText>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout title="Plant Details" mode="context">
      <View style={styles.hero}>
        <AppText style={styles.emoji}>{plant.emoji}</AppText>
        <AppText variant="title" style={styles.title}>
          {plant.name}
        </AppText>
        <AppText color={colors.textMuted}>{plant.category}</AppText>
      </View>
      <Card style={styles.card}>
        <AppText variant="heading">A little introduction</AppText>
        <AppText>{plant.description}</AppText>
      </Card>
      <Card style={styles.sampleCard}>
        <AppText variant="bodyStrong">Preview content</AppText>
        <AppText variant="caption" color={colors.textMuted}>
          {plant.sampleNote} Verified growing guidance will be added after its
          sources are reviewed.
        </AppText>
      </Card>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: "center", gap: spacing.sm, paddingVertical: spacing.xl },
  emoji: { fontSize: 88, lineHeight: 104 },
  title: { color: colors.forest, textAlign: "center" },
  card: { gap: spacing.sm },
  sampleCard: {
    gap: spacing.sm,
    backgroundColor: colors.leafLight,
    borderColor: colors.leafLight,
  },
});
