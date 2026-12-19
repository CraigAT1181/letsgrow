import { StyleSheet, View } from "react-native";
import AppText from "../../components/AppText";
import Card from "../../components/Card";
import ScreenLayout from "../../components/ScreenLayout";
import colors from "../../constants/colors";
import spacing from "../../constants/spacing";
import plants from "../../data/plants";
import PlantCard from "../../components/PlantCard";

const opportunityTypes = [
  { emoji: "🏠", label: "Sowing indoors" },
  { emoji: "🌤️", label: "Sowing outdoors" },
  { emoji: "🪴", label: "Planting out" },
];

export default function GrowNowScreen() {
  return (
    <ScreenLayout title="Grow Now" mode="context">
      <AppText variant="title">What could we grow? 🌱</AppText>
      <Card style={styles.notice}>
        <AppText variant="bodyStrong">Seasonal ideas are on their way</AppText>
        <AppText color={colors.textMuted}>
          This preview does not make seasonal recommendations. Future guidance
          will consider growing method and local conditions.
        </AppText>
      </Card>
      <View style={styles.types}>
        {opportunityTypes.map((type) => (
          <View key={type.label} style={styles.type}>
            <AppText style={styles.typeEmoji}>{type.emoji}</AppText>
            <AppText variant="caption" style={styles.typeLabel}>
              {type.label}
            </AppText>
          </View>
        ))}
      </View>
      <AppText variant="heading">Sample plants to explore</AppText>
      {plants.map((plant) => (
        <PlantCard
          key={plant.id}
          plant={plant}
          note="Example only · not a seasonal suggestion"
        />
      ))}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  notice: {
    gap: spacing.sm,
    backgroundColor: colors.sky,
    borderColor: colors.sky,
  },
  types: { flexDirection: "row", gap: spacing.sm },
  type: {
    flex: 1,
    minHeight: 100,
    borderRadius: spacing.radiusMedium,
    backgroundColor: colors.leafLight,
    padding: spacing.sm,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },
  typeEmoji: { fontSize: 26 },
  typeLabel: { textAlign: "center", color: colors.forest },
});
