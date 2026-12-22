import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, View } from 'react-native';
import AppHeader from './AppHeader';
import colors from '../constants/colors';
import spacing from '../constants/spacing';

export default function ScreenLayout({
  title,
  mode = 'main',
  children,
  scroll = true,
  contentStyle,
}) {
  const Content = scroll ? ScrollView : View;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <AppHeader title={title} mode={mode} />
      <Content
        style={styles.content}
        contentContainerStyle={scroll ? [styles.scrollContent, contentStyle] : undefined}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </Content>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.pageHorizontal,
    paddingTop: spacing.pageTop,
    paddingBottom: spacing.pageBottom,
    gap: spacing.lg,
  },
});
