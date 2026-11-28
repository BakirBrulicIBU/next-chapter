import { Link, Stack } from "expo-router";

import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";

export default function BooksLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: "My books",
          headerRight: () => (
            <Link href="/about" style={{ color: theme.primary, fontSize: 16 }}>
              About
            </Link>
          ),
        }}
      />
      <Stack.Screen name="book/[id]" options={{ title: "" }} />
    </Stack>
  );
}
