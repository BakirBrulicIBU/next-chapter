import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import Stars from "@/components/Stars";
import SummaryRow from "@/components/SummaryRow";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { books } from "@/data/books";
import { useTheme } from "@/hooks/use-theme";
import type { Book } from "@/types";

export default function ProfileScreen() {
  const theme = useTheme();

  const topRated: Book | undefined = [...books].sort(
    (a, b) => b.rating - a.rating,
  )[0];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.user}>
        <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
          <Text style={[styles.initials, { color: theme.onPrimary }]}>G</Text>
        </View>
        <View>
          <Text style={[styles.name, { color: theme.text }]}>Guest reader</Text>
          <Text style={[styles.muted, { color: theme.muted }]}>
            Your reading at a glance
          </Text>
        </View>
      </View>

      <SummaryRow books={books} />

      {topRated && (
        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.label, { color: theme.muted }]}>Top rated</Text>
          <Text style={[styles.title, { color: theme.text }]}>
            {topRated.title}
          </Text>
          <Text style={[styles.muted, { color: theme.muted }]}>
            {topRated.author}
          </Text>
          <Stars rating={topRated.rating} />
          <Link
            href={`/book/${topRated.id}`}
            style={[styles.link, { color: theme.primary }]}
          >
            Open book
          </Link>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.xl, gap: Spacing.xl },
  user: { flexDirection: "row", alignItems: "center", gap: Spacing.lg },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: Radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: { fontSize: FontSize.hero, fontWeight: "800" },
  name: { fontSize: FontSize.title, fontWeight: "700" },
  muted: { fontSize: FontSize.body },
  card: {
    padding: Spacing.lg,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  label: { fontSize: FontSize.small, fontWeight: "600" },
  title: { fontSize: FontSize.title, fontWeight: "700" },
  link: { fontSize: FontSize.body, fontWeight: "700", marginTop: Spacing.sm },
});
