import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EmptyState } from "@/components/EmptyState";
import { Loading } from "@/components/Loading";
import { SummaryRow } from "@/components/SummaryRow";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useWorkoutsStore } from "@/store/workouts";
import { WORKOUT_TYPES, type Workout } from "@/types";
import { formatDate } from "@/utils/format";

export default function StatsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const workouts = useWorkoutsStore((state) => state.workouts);
  const status = useWorkoutsStore((state) => state.status);

  if (status === "idle" || status === "loading") return <Loading />;

  if (workouts.length === 0) {
    return (
      <EmptyState
        title="No stats yet"
        message="Add a workout to see your totals."
      />
    );
  }

  const longest = workouts.reduce<Workout | undefined>(
    (best, w) => (!best || w.durationMin > best.durationMin ? w : best),
    undefined,
  );
  const perType = WORKOUT_TYPES.map((type) => ({
    type,
    count: workouts.filter((w) => w.type === type).length,
  })).filter((row) => row.count > 0);

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Spacing.md + insets.bottom },
      ]}
    >
      <SummaryRow workouts={workouts} />

      {longest ? (
        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.label, { color: theme.muted }]}>
            Longest workout
          </Text>
          <Text style={[styles.value, { color: theme.text }]}>
            {longest.title}
          </Text>
          <Text style={[styles.details, { color: theme.muted }]}>
            {formatDate(longest.date)} · {longest.durationMin} min
          </Text>
          <Link
            href={`/workout/${longest.id}`}
            style={[styles.link, { color: theme.primary }]}
          >
            Open workout
          </Link>
        </View>
      ) : null}

      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.label, { color: theme.muted }]}>
          Workouts by type
        </Text>
        {perType.map((row) => (
          <View key={row.type} style={styles.row}>
            <Text style={[styles.rowLabel, { color: theme.text }]}>
              {row.type}
            </Text>
            <Text style={[styles.rowValue, { color: theme.primary }]}>
              {row.count}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  card: {
    padding: Spacing.md,
    gap: Spacing.xs,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.md,
  },
  label: {
    fontSize: FontSize.small,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  value: {
    fontSize: FontSize.title,
    fontWeight: "700",
  },
  details: {
    fontSize: FontSize.small,
  },
  link: {
    fontSize: FontSize.body,
    fontWeight: "600",
    marginTop: Spacing.sm,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: Spacing.xs,
  },
  rowLabel: {
    fontSize: FontSize.body,
    textTransform: "capitalize",
  },
  rowValue: {
    fontSize: FontSize.body,
    fontWeight: "700",
  },
});
