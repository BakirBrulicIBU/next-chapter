import { Stack, useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  type TextInputInstance,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import FormField from "@/components/FormField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { BookFormValues } from "@/types";

const emptyValues: BookFormValues = {
  title: "",
  author: "",
  rating: "",
  status: null,
  hasNote: false,
  note: "",
};

export default function NewBookScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [values, setValues] = useState<BookFormValues>(emptyValues);

  const authorRef = useRef<TextInputInstance>(null);
  const ratingRef = useRef<TextInputInstance>(null);

  function set<K extends keyof BookFormValues>(
    key: K,
    value: BookFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  function save() {
    console.log(values);
  }

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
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

      <FormField
        label="Title"
        placeholder="Book title"
        value={values.title}
        onChangeText={(text) => set("title", text)}
        autoCapitalize="words"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => authorRef.current?.focus()}
      />

      <FormField
        ref={authorRef}
        label="Author"
        placeholder="Who wrote it?"
        value={values.author}
        onChangeText={(text) => set("author", text)}
        autoCapitalize="words"
        autoCorrect={false}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => ratingRef.current?.focus()}
      />

      <FormField
        ref={ratingRef}
        label="Rating"
        placeholder="0 to 5, for example 4,5"
        value={values.rating}
        onChangeText={(text) => set("rating", text)}
        keyboardType="decimal-pad"
        returnKeyType="done"
      />

      <FormField
        label="Note"
        placeholder="What did you think?"
        multiline
        autoCapitalize="sentences"
        style={styles.note}
        value={values.note}
        onChangeText={(text) => set("note", text)}
      />

      <Pressable
        onPress={save}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.primary },
          pressed && { opacity: 0.7 },
        ]}
      >
        <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
          Save book
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.lg, padding: Spacing.lg },
  cancel: { fontSize: 16, marginRight: Spacing.lg },
  note: { minHeight: 96, textAlignVertical: "top" },
  button: {
    alignItems: "center",
    marginTop: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: Radius.pill,
  },
  buttonText: { fontSize: FontSize.body, fontWeight: "700" },
});
