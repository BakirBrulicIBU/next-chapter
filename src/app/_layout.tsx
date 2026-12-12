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
 * ├── edit-book/[id]    Edit book (modal) /edit-book/1
 * └── +not-found        Unknown address
 *
 * Inside a tab: the book list, book details and the profile. They keep
 * the tab bar visible, and each tab remembers its own Stack.
 * Root Stack: About, the add and edit modals and not-found. They open on top
 * of the tabs and cover the tab bar.
 */

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

import { useHeaderOptions } from "@/hooks/use-header-options";
import { useBooksStore } from "@/store/books-store";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const load = useBooksStore((s) => s.load);

  useEffect(() => {
    load();
  }, [load]);
  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: "About" }} />
        <Stack.Screen
          name="new-book"
          options={{ title: "New book", presentation: "modal" }}
        />
        <Stack.Screen
          name="edit-book/[id]"
          options={{ title: "Edit book", presentation: "modal" }}
        />
      </Stack>
    </>
  );
}
