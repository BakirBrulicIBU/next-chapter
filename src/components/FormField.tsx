import type { Ref } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    View,
    type TextInputInstance,
    type TextInputProps,
} from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
  ref?: Ref<TextInputInstance>;
};

export default function FormField({
  label,
  error,
  ref,
  style,
  ...inputProps
}: FormFieldProps) {
  const theme = useTheme();

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>

      <TextInput
        ref={ref}
        accessibilityLabel={label}
        placeholderTextColor={theme.muted}
        style={[
          styles.input,
          {
            color: theme.text,
            backgroundColor: error ? theme.dangerSoft : theme.card,
            borderColor: error ? theme.danger : theme.border,
          },
          style,
        ]}
        {...inputProps}
      />

      {error ? (
        <Text style={[styles.error, { color: theme.danger }]}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: Spacing.xs },
  label: { fontSize: FontSize.body, fontWeight: "600" },
  input: {
    minHeight: 48,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderWidth: 1,
    borderRadius: Radius.sm,
    fontSize: FontSize.body,
  },
  error: { fontSize: FontSize.small },
});
