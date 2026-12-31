import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { showSettingsAlert } from "@/utils/permissions";

type CoverPhotoFieldProps = {
  uri?: string;
  onChange: (uri: string) => void;
};

export default function CoverPhotoField({
  uri,
  onChange,
}: CoverPhotoFieldProps) {
  const theme = useTheme();
  const [message, setMessage] = useState("");

  function applyResult(result: ImagePicker.ImagePickerResult) {
    if (!result.canceled) {
      onChange(result.assets[0].uri);
    }
  }

  async function takePhoto() {
    setMessage("");

    try {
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

      applyResult(await ImagePicker.launchCameraAsync({ quality: 0.7 }));
    } catch {
      setMessage("The camera could not be opened. Try the gallery instead.");
    }
  }

  async function choosePhoto() {
    setMessage("");

    try {
      applyResult(await ImagePicker.launchImageLibraryAsync({ quality: 0.7 }));
    } catch {
      setMessage("The photo could not be opened. Try another one.");
    }
  }

  const buttons = [
    { label: "Camera", onPress: takePhoto },
    { label: "Gallery", onPress: choosePhoto },
  ];

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.text }]}>Cover photo</Text>

      {uri ? (
        <Image
          source={{ uri }}
          style={styles.photo}
          accessibilityLabel="Cover photo"
        />
      ) : null}

      <View style={styles.buttons}>
        {buttons.map((b) => (
          <Pressable
            key={b.label}
            onPress={b.onPress}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.card, borderColor: theme.border },
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text style={[styles.buttonText, { color: theme.primary }]}>
              {b.label}
            </Text>
          </Pressable>
        ))}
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
  photo: { width: "100%", aspectRatio: 16 / 9, borderRadius: Radius.md },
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
