import AppText from "../../../components/AppText";
import Card from "../../../components/Card";
import ScreenLayout from "../../../components/ScreenLayout";
import colors from "../../../constants/colors";

export default function AdultAreaScreen() {
  return (
    <ScreenLayout title="Adult Area" mode="context">
      <AppText variant="title">Adult Area</AppText>
      <Card>
        <AppText variant="bodyStrong">A separate space for grown-ups</AppText>
        <AppText color={colors.textMuted}>
          This screen is a placeholder. It does not include verification,
          account management, subscriptions or payments.
        </AppText>
      </Card>
    </ScreenLayout>
  );
}
