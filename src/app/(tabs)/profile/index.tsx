import { StyleSheet, Text, View } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function ProfileScreen() {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
        <Text style={[styles.initials, { color: theme.onPrimary }]}>G</Text>
      </View>
      <Text style={[styles.name, { color: theme.text }]}>Guest reader</Text>
      <Text style={[styles.text, { color: theme.muted }]}>
        Log in to keep your books in your own account.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: Spacing.lg,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: Radius.pill,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  initials: { fontSize: FontSize.hero, fontWeight: "800" },
  name: { fontSize: FontSize.title, fontWeight: "700" },
  text: { fontSize: FontSize.body, textAlign: "center" },
});
