import { Link, Stack, useLocalSearchParams } from "expo-router";
import { StyleSheet } from "react-native";

import { EmptyState } from "@/components/EmptyState";
import { Loading } from "@/components/Loading";
import { WorkoutDetails } from "@/components/WorkoutDetails";
import { FontSize } from "@/constants/theme";
import { useGoBack } from "@/hooks/use-go-back";
import { useTheme } from "@/hooks/use-theme";
import { useWorkout, useWorkoutsStore } from "@/store/workouts";

export default function WorkoutDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const goBack = useGoBack();
  const workout = useWorkout(id);
  const status = useWorkoutsStore((state) => state.status);

  if (status === "idle" || status === "loading") return <Loading />;

  if (!workout) {
    return (
      <EmptyState
        title="Workout not found"
        message={`There is no workout with id ${id}.`}
      />
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: workout.title,
          headerRight: () => (
            <Link
              href={`/edit-workout/${id}`}
              style={[styles.edit, { color: theme.primary }]}
            >
              Edit
            </Link>
          ),
        }}
      />
      <WorkoutDetails workout={workout} onBack={goBack} />
    </>
  );
}

const styles = StyleSheet.create({
  edit: {
    fontSize: FontSize.body,
    fontWeight: "700",
  },
});
