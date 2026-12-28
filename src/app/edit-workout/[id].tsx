import { useLocalSearchParams } from "expo-router";

import { EmptyState } from "@/components/EmptyState";
import { WorkoutForm } from "@/components/WorkoutForm";
import { getWorkout, updateWorkout } from "@/data/api";
import { useGoBack } from "@/hooks/use-go-back";
import { toFormValues, type WorkoutData } from "@/utils/workout-form";

export default function EditWorkoutScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const goBack = useGoBack();
  const workout = getWorkout(id);

  if (!workout) {
    return (
      <EmptyState
        title="Workout not found"
        message={`There is no workout with id ${id}.`}
      />
    );
  }

  async function save(data: WorkoutData) {
    await updateWorkout(id, data);
    goBack();
  }

  return (
    <WorkoutForm
      initialValues={toFormValues(workout)}
      submitLabel="Save changes"
      onSubmit={save}
    />
  );
}
