import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { showSettingsAlert } from "@/utils/permissions";

export default function CoverPhotoField() {
  const theme = useTheme();
  const [message, setMessage] = useState("");

  async function takePhoto() {
    setMessage("");

    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      setMessage(
        "Without the camera you can't take a cover photo. You can still save the book.",
      );
      if (!permission.canAskAgain) {
        showSettingsAlert(
          "Camera is off",
          "Allow the camera in the settings to take a cover photo.",
        );
      }
      return;
    }
  }

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.text }]}>Cover photo</Text>

      <View style={styles.buttons}>
        <Pressable
          onPress={takePhoto}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.card, borderColor: theme.border },
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={[styles.buttonText, { color: theme.primary }]}>
            Camera
          </Text>
        </Pressable>
      </View>

      {message ? (
        <Text style={[styles.message, { color: theme.muted }]}>{message}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: Spacing.sm },
  label: { fontSize: FontSize.body, fontWeight: "600" },
  buttons: { flexDirection: "row", gap: Spacing.sm },
  button: {
    flex: 1,
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderRadius: Radius.sm,
    borderWidth: 1,
  },
  buttonText: { fontSize: FontSize.body, fontWeight: "600" },
  message: { fontSize: FontSize.small },
});
