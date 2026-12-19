import { StyleSheet, View } from "react-native";
import AppText from "../../../components/AppText";
import Card from "../../../components/Card";
import ScreenLayout from "../../../components/ScreenLayout";
import colors from "../../../constants/colors";
import spacing from "../../../constants/spacing";

const sampleMissions = [
  {
    emoji: "🐞",
    title: "Look for tiny garden visitors",
    detail: "A sample nature mission",
  },
  {
    emoji: "☁️",
    title: "Watch the clouds drift by",
    detail: "A sample observation mission",
  },
  {
    emoji: "🌼",
    title: "Find a flower outside",
    detail: "A sample exploring mission",
  },
];

export default function MissionsScreen() {
  return (
    <ScreenLayout title="Missions">
      <AppText variant="title">Little adventures await 🦋</AppText>
      <AppText color={colors.textMuted}>
        Missions are for exploring and learning. These examples are previews
        only.
      </AppText>
      {sampleMissions.map((mission) => (
        <Card key={mission.title} style={styles.card}>
          <AppText style={styles.emoji}>{mission.emoji}</AppText>
          <View style={styles.copy}>
            <AppText variant="bodyStrong">{mission.title}</AppText>
            <AppText variant="caption" color={colors.textMuted}>
              {mission.detail}
            </AppText>
          </View>
        </Card>
      ))}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  emoji: { fontSize: 34 },
  copy: { flex: 1, gap: spacing.xs },
});
