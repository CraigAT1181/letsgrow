import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import colors from '../../../constants/colors';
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
          paddingTop: 6,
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
            <Text style={{ fontSize: 19, opacity: focused ? 1 : 0.72 }}>{tabIcons.garden}</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: 'Discover',
          tabBarAccessibilityLabel: 'Discover tab',
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 19, opacity: focused ? 1 : 0.72 }}>{tabIcons.discover}</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="missions"
        options={{
          title: 'Missions',
          tabBarAccessibilityLabel: 'Missions tab',
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 19, opacity: focused ? 1 : 0.72 }}>{tabIcons.missions}</Text>
          ),
        }}
      />
    </Tabs>
  );
}
