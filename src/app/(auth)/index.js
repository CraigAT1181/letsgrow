import { StyleSheet, View } from "react-native";
import { router } from "expo-router";
import AppText from "../../components/AppText";
import Button from "../../components/Button";
import ScreenLayout from "../../components/ScreenLayout";
import colors from "../../constants/colors";
import spacing from "../../constants/spacing";
import { useGuestAccess } from "../../contexts/GuestAccessContext";

export default function GuestEntryScreen() {
  const { continueAsGuest } = useGuestAccess();

  function enterGarden() {
    continueAsGuest();
    router.replace("/(app)/(tabs)/garden");
  }

  return (
    <ScreenLayout title="Welcome" mode="plain" contentStyle={styles.content}>
      <View style={styles.hero}>
        <AppText style={styles.heroEmoji}>🌱</AppText>
        <AppText variant="hero" style={styles.title}>
          Let’s grow something wonderful
        </AppText>
        <AppText color={colors.textMuted} style={styles.intro}>
          Explore plants, enjoy nature and start your gardening adventure.
        </AppText>
      </View>
      <Button onPress={enterGarden}>Continue as a guest</Button>
      <AppText variant="caption" color={colors.textMuted} style={styles.note}>
        This preview keeps access on this screen only. It does not create an
        account.
      </AppText>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, justifyContent: "center", gap: spacing.xl },
  hero: {
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  heroEmoji: { fontSize: 72, lineHeight: 88 },
  title: { textAlign: "center", color: colors.forest },
  intro: { textAlign: "center", maxWidth: 320 },
  note: { textAlign: "center" },
});
