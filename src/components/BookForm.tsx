import { Stack, useRouter } from "expo-router";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
  type TextInputInstance,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CoverPhotoField from "@/components/CoverPhotoField";
import FilterChip from "@/components/FilterChip";
import FormField from "@/components/FormField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { statusLabels, type BookFormValues, type BookStatus } from "@/types";
import { vibrateError, vibrateSuccess } from "@/utils/haptics";
import { savePhoto } from "@/utils/photos";
import { validateBook } from "@/utils/validate";

const statuses: BookStatus[] = ["to-read", "reading", "finished"];

type BookFormProps = {
  initialValues: BookFormValues;
  submitLabel: string;
  onSubmit: (values: BookFormValues) => Promise<void>;
};

export default function BookForm({
  initialValues,
  submitLabel,
  onSubmit,
}: BookFormProps) {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const [values, setValues] = useState<BookFormValues>(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const errors = validateBook(values);
  const shown = submitted ? errors : {};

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

  async function save() {
    if (saving) {
      return;
    }

    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      vibrateError();
      return;
    }

    setSaving(true);
    let photoUri = values.photoUri;
    if (photoUri) {
      try {
        photoUri = await savePhoto(photoUri);
      } catch {
        photoUri = initialValues.photoUri;
        Alert.alert(
          "Photo not saved",
          "The book was saved without the new photo.",
        );
      }
    }

    await onSubmit({ ...values, photoUri });
    vibrateSuccess();
    close();
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        style={styles.flex}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.container}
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

        <CoverPhotoField
          uri={values.photoUri}
          onChange={(uri) => set("photoUri", uri)}
        />

        <FormField
          label="Title"
          placeholder="Book title"
          value={values.title}
          onChangeText={(text) => set("title", text)}
          error={shown.title}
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
          error={shown.author}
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
          error={shown.rating}
          keyboardType="decimal-pad"
          returnKeyType="done"
        />

        <View style={styles.group}>
          <Text style={[styles.label, { color: theme.text }]}>Status</Text>
          <View style={styles.chips}>
            {statuses.map((s) => (
              <FilterChip
                key={s}
                label={statusLabels[s]}
                selected={values.status === s}
                onPress={() => set("status", s)}
              />
            ))}
          </View>
          {shown.status ? (
            <Text style={[styles.error, { color: theme.danger }]}>
              {shown.status}
            </Text>
          ) : null}
        </View>

        <View style={styles.switchRow}>
          <Text style={[styles.label, { color: theme.text }]}>Add a note</Text>
          <Switch
            value={values.hasNote}
            onValueChange={(on) => set("hasNote", on)}
            trackColor={{ true: theme.primary, false: theme.border }}
            accessibilityLabel="Add a note"
          />
        </View>

        {values.hasNote ? (
          <FormField
            label="Note"
            placeholder="What did you think?"
            multiline
            autoCapitalize="sentences"
            style={styles.note}
            value={values.note}
            onChangeText={(text) => set("note", text)}
            error={shown.note}
          />
        ) : null}
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            paddingBottom: Spacing.lg + insets.bottom,
            borderTopColor: theme.border,
          },
        ]}
      >
        <Pressable
          onPress={save}
          disabled={saving}
          accessibilityRole="button"
          accessibilityState={{ busy: saving }}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary },
            pressed && { opacity: 0.7 },
          ]}
        >
          {saving ? (
            <ActivityIndicator color={theme.onPrimary} />
          ) : (
            <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
              {submitLabel}
            </Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { gap: Spacing.lg, padding: Spacing.lg },
  cancel: { fontSize: 16, marginRight: Spacing.lg },
  group: { gap: Spacing.sm },
  label: { fontSize: FontSize.body, fontWeight: "600" },
  error: { fontSize: FontSize.small },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  note: { minHeight: 96, textAlignVertical: "top" },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  button: {
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderRadius: Radius.pill,
  },
  buttonText: { fontSize: FontSize.body, fontWeight: "700" },
});
