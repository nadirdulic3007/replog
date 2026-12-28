import { Link, Stack, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet } from "react-native";

import { EmptyState } from "@/components/EmptyState";
import { WorkoutDetails } from "@/components/WorkoutDetails";
import { FontSize } from "@/constants/theme";
import { getWorkout } from "@/data/api";
import { useGoBack } from "@/hooks/use-go-back";
import { useTheme } from "@/hooks/use-theme";

export default function WorkoutDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const goBack = useGoBack();
  const [workout, setWorkout] = useState(() => getWorkout(id));

  useFocusEffect(
    useCallback(() => {
      setWorkout(getWorkout(id));
    }, [id]),
  );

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
