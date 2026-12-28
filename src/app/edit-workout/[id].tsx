import { useLocalSearchParams } from "expo-router";

import { EmptyState } from "@/components/EmptyState";
import { Loading } from "@/components/Loading";
import { WorkoutForm } from "@/components/WorkoutForm";
import { useGoBack } from "@/hooks/use-go-back";
import { useWorkout, useWorkoutsStore } from "@/store/workouts";
import { toFormValues, type WorkoutData } from "@/utils/workout-form";

export default function EditWorkoutScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const goBack = useGoBack();
  const workout = useWorkout(id);
  const hydrated = useWorkoutsStore((state) => state.hydrated);
  const updateWorkout = useWorkoutsStore((state) => state.updateWorkout);

  if (!hydrated) return <Loading />;

  if (!workout) {
    return (
      <EmptyState
        title="Workout not found"
        message={`There is no workout with id ${id}.`}
      />
    );
  }

  function save(data: WorkoutData) {
    updateWorkout(id, data);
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
