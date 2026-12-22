import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import colors from '../../../constants/colors';
import spacing from '../../../constants/spacing';
import shadows from '../../../constants/shadows';
import typography from '../../../constants/typography';

const tabIcons = {
  garden: '🌱',
  discover: '🔎',
  missions: '🦋',
};

export default function PrimaryTabsLayout() {
  return (
    <Tabs
      initialRouteName="garden"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.forest,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          minHeight: 66,
          paddingTop: spacing.sm,
          paddingBottom: spacing.sm,
          ...shadows.tabBar,
        },
        tabBarLabelStyle: {
          ...typography.caption,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="garden"
        options={{
          title: 'My Garden',
          tabBarAccessibilityLabel: 'My Garden tab',
          tabBarIcon: ({ focused }) => (
            <Text style={[typography.tabIcon, { opacity: focused ? 1 : 0.72 }]}>
              {tabIcons.garden}
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: 'Discover',
          tabBarAccessibilityLabel: 'Discover tab',
          tabBarIcon: ({ focused }) => (
            <Text style={[typography.tabIcon, { opacity: focused ? 1 : 0.72 }]}>
              {tabIcons.discover}
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="missions"
        options={{
          title: 'Missions',
          tabBarAccessibilityLabel: 'Missions tab',
          tabBarIcon: ({ focused }) => (
            <Text style={[typography.tabIcon, { opacity: focused ? 1 : 0.72 }]}>
              {tabIcons.missions}
            </Text>
          ),
        }}
      />
    </Tabs>
  );
}
