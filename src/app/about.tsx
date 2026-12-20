import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { sampleBooks } from "@/data/sample-books";
import { useTheme } from "@/hooks/use-theme";
import { useBooksStore } from "@/store/books-store";

export default function AboutScreen() {
  const theme = useTheme();

  async function reset() {
    await useBooksStore.persist.clearStorage();
    useBooksStore.setState({ books: sampleBooks });
  }

  function confirmReset() {
    Alert.alert(
      "Reset all books?",
      "Your saved books will be deleted and the sample books put back.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Reset", style: "destructive", onPress: reset },
      ],
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Next Chapter</Text>
      <Text style={[styles.text, { color: theme.muted }]}>
        A personal reading list where you save books you want to read, are
        reading, or have finished. Each book can have a rating, a short note and
        a cover photo.
      </Text>

      <Pressable
        onPress={confirmReset}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          { borderColor: theme.danger },
          pressed && { opacity: 0.7 },
        ]}
      >
        <Text style={[styles.buttonText, { color: theme.danger }]}>
          Reset to sample books
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg, gap: Spacing.sm },
  title: { fontSize: FontSize.title, fontWeight: "700" },
  text: { fontSize: FontSize.body, lineHeight: 22 },
  button: {
    marginTop: Spacing.xl,
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  buttonText: { fontSize: FontSize.body, fontWeight: "700" },
});
