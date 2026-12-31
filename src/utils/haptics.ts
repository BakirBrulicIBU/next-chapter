import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

async function vibrate(
  androidType: Haptics.AndroidHaptics,
  type: Haptics.NotificationFeedbackType,
) {
  if (Platform.OS !== "android") {
    return Haptics.notificationAsync(type);
  }

  try {
    await Haptics.performAndroidHapticsAsync(androidType);
  } catch {
    await Haptics.notificationAsync(type);
  }
}

export function vibrateSuccess() {
  return vibrate(
    Haptics.AndroidHaptics.Confirm,
    Haptics.NotificationFeedbackType.Success,
  );
}

export function vibrateError() {
  return vibrate(
    Haptics.AndroidHaptics.Reject,
    Haptics.NotificationFeedbackType.Error,
  );
}
