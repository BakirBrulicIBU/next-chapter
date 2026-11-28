import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function NewBookScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return (
    <View
      style={[styles.container, { paddingBottom: Spacing.lg + insets.bottom }]}
    >
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close} accessibilityRole="button">
              <Text style={[styles.cancel, { color: theme.primary }]}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />

      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>Add a book</Text>
        <Text style={[styles.text, { color: theme.muted }]}>
          Here you will add a new book to your list. The form comes next week.
        </Text>
      </View>

      <Pressable
        onPress={close}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.primary },
          pressed && { opacity: 0.7 },
        ]}
      >
        <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
          Done
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    padding: Spacing.lg,
  },
  content: { gap: Spacing.sm },
  title: { fontSize: FontSize.title, fontWeight: "700" },
  text: { fontSize: FontSize.body, lineHeight: 22 },
  cancel: { fontSize: 16, marginRight: Spacing.lg },
  button: {
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderRadius: Radius.pill,
  },
  buttonText: { fontSize: FontSize.body, fontWeight: "700" },
});
