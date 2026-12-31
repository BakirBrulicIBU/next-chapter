import { File, Paths } from "expo-file-system";
import { Platform } from "react-native";

// The camera and gallery give a temporary file that the system can delete,
// so the photo is copied into the app's own document folder.
export async function savePhoto(uri: string): Promise<string> {
  // The web has no document folder, and a saved photo needs no second copy.
  if (Platform.OS === "web" || uri.startsWith(Paths.document.uri)) {
    return uri;
  }

  const photo = new File(uri);
  const copy = new File(
    Paths.document,
    `cover-${Date.now()}${photo.extension}`,
  );
  await photo.copy(copy);
  return copy.uri;
}
