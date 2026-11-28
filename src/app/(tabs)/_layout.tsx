import { Link, Tabs } from "expo-router";
import { SymbolView } from "expo-symbols";

import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function TabsLayout() {
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: theme.background },
        headerTintColor: theme.text,
        headerTitleStyle: { fontWeight: "800" },
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: theme.background },
        tabBarStyle: {
          backgroundColor: theme.card,
          borderTopColor: theme.border,
        },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.muted,
      }}
    >
      <Tabs.Screen
        name="(books)/index"
        options={{
          title: "Books",
          headerTitle: "My books",
          headerRightContainerStyle: { paddingRight: Spacing.lg },
          headerRight: () => (
            <Link href="/about" style={{ color: theme.primary, fontSize: 16 }}>
              About
            </Link>
          ),
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{
                ios: "book.fill",
                android: "menu_book",
                web: "menu_book",
              }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen name="(books)/book/[id]" options={{ href: null }} />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: "person.fill", android: "person", web: "person" }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
