import { router } from "expo-router";
import AppText from "../../../components/AppText";
import Button from "../../../components/Button";
import Card from "../../../components/Card";
import ScreenLayout from "../../../components/ScreenLayout";
import colors from "../../../constants/colors";

export default function SettingsScreen() {
  return (
    <ScreenLayout title="Settings" mode="context">
      <AppText variant="title">A grown-up corner ⚙️</AppText>
      <AppText color={colors.textMuted}>
        Settings are a preview. Account and device controls are not connected
        yet.
      </AppText>
      <Card>
        <AppText variant="bodyStrong">App preferences</AppText>
        <AppText variant="caption" color={colors.textMuted}>
          Preference controls will be added when they are designed.
        </AppText>
      </Card>
      <Button variant="secondary" onPress={() => router.push("/adult")}>
        Open Adult Area
      </Button>
    </ScreenLayout>
  );
}
