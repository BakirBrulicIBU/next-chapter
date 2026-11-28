/*
 * Navigator tree
 *
 * Root Stack                              src/app/_layout.tsx
 * ├── (tabs)            NativeTabs        src/app/(tabs)/_layout.tsx
 * │   ├── (books)       Stack             src/app/(tabs)/(books)/_layout.tsx
 * │   │   ├── index     Book list         /
 * │   │   └── book/[id] Book details      /book/1
 * │   └── profile       Stack             src/app/(tabs)/profile/_layout.tsx
 * │       └── index     Reading stats     /profile
 * ├── about             About             /about
 * ├── new-book          Add book (modal)  /new-book
 * └── +not-found        Unknown address
 *
 * Inside a tab: the book list, book details and the profile. They keep
 * the tab bar visible, and each tab remembers its own Stack.
 * Root Stack: About, the add-book modal and not-found. They open on top
 * of the tabs and cover the tab bar.
 */

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { useTheme } from "@/hooks/use-theme";

export default function RootLayout() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerTitleStyle: { fontWeight: "800" },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false, title: "Books" }}
        />
        <Stack.Screen name="about" options={{ title: "About" }} />
        <Stack.Screen name="book/[id]" options={{ title: "" }} />
      </Stack>
    </>
  );
}
