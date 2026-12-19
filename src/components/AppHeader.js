import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import AppText from './AppText';
import colors from '../constants/colors';
import spacing from '../constants/spacing';

export default function AppHeader({ title, mode = 'main' }) {
  const showSettings = mode === 'main';
  const showBack = mode === 'context';

  function openSettings() {
    router.push('/settings');
  }

  function goBack() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/(app)/(tabs)/garden');
  }

  return (
    <View style={styles.header}>
      {showSettings ? (
        <View style={styles.brand}>
          <AppText variant="caption" color={colors.leaf} style={styles.brandLabel}>
            LETSGROW
          </AppText>
          <AppText variant="heading">{title}</AppText>
        </View>
      ) : showBack ? (
        <>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={goBack}
            hitSlop={10}
            style={styles.backButton}
          >
            <AppText variant="heading" color={colors.forest}>
              ‹
            </AppText>
          </Pressable>
          <AppText variant="heading" style={styles.contextTitle}>
            {title}
          </AppText>
        </>
      ) : (
        <AppText variant="heading" style={styles.plainTitle}>
          {title}
        </AppText>
      )}

      {showSettings ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open Settings"
          onPress={openSettings}
          hitSlop={8}
          style={styles.settingsButton}
        >
          <AppText variant="heading" color={colors.forest}>
            ⚙
          </AppText>
        </Pressable>
      ) : showBack ? (
        <View style={styles.trailingSpace} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.pageHorizontal,
    paddingVertical: spacing.sm,
  },
  brand: { flex: 1, gap: 2 },
  brandLabel: { letterSpacing: 1.5, fontWeight: '700' },
  settingsButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.leafLight,
  },
  backButton: {
    width: 42,
    height: 44,
    justifyContent: 'center',
  },
  contextTitle: { flex: 1, textAlign: 'center' },
  plainTitle: { flex: 1, textAlign: 'center' },
  trailingSpace: { width: 42 },
});
