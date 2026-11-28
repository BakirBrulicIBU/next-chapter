import { Link, Stack } from "expo-router";

import { Spacing } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";

export const unstable_settings = {
  anchor: "index",
};

export default function BooksLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: "My books",
          headerLeft: () => (
            <Link
              href="/about"
              style={{
                color: theme.primary,
                fontSize: 16,
                marginRight: Spacing.lg,
              }}
            >
              About
            </Link>
          ),
          headerRight: () => (
            <Link
              href="/new-book"
              style={{ color: theme.primary, fontSize: 16, fontWeight: "700" }}
            >
              Add
            </Link>
          ),
        }}
      />
      <Stack.Screen name="book/[id]" options={{ title: "" }} />
    </Stack>
  );
}
