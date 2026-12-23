import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import type { ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONT_SIZE } from '../../src/constants/theme';
import { STRINGS } from '../../src/constants/strings';

// Extract icon components to prevent re-renders
const HomeIcon = ({ color, size }: { color: ColorValue; size: number }) => (
  <Ionicons name="home" size={size} color={color as string} />
);

const ClientsIcon = ({ color, size }: { color: ColorValue; size: number }) => (
  <Ionicons name="people" size={size} color={color as string} />
);

const HistoryIcon = ({ color, size }: { color: ColorValue; size: number }) => (
  <Ionicons name="document-text" size={size} color={color as string} />
);

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle: {
          backgroundColor: COLORS.background,
          borderTopColor: COLORS.divider,
          borderTopWidth: 1,
          paddingTop: 4,
          paddingBottom: Math.max(insets.bottom, 8),
          height: 60 + Math.max(insets.bottom, 0),
        },
        tabBarLabelStyle: {
          fontSize: FONT_SIZE.xs,
          fontWeight: '500',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: STRINGS.navigation.home,
          tabBarIcon: HomeIcon,
        }}
      />
      <Tabs.Screen
        name="clientes"
        options={{
          title: STRINGS.navigation.clientes,
          tabBarIcon: ClientsIcon,
        }}
      />
      <Tabs.Screen
        name="historial"
        options={{
          title: STRINGS.navigation.historial,
          tabBarIcon: HistoryIcon,
        }}
      />
      <Tabs.Screen
        name="pdf-viewer"
        options={{
          href: null,
          headerShown: false,
        }}
      />
    </Tabs>
  );
}