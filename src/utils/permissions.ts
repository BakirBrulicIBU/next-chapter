import * as Linking from "expo-linking";
import { Alert } from "react-native";

export function showSettingsAlert(title: string, message: string) {
  Alert.alert(title, message, [
    { text: "Not now", style: "cancel" },
    { text: "Open settings", onPress: () => Linking.openSettings() },
  ]);
}
