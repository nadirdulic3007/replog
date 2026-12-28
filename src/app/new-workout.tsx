import { WorkoutForm } from "@/components/WorkoutForm";
import { useGoBack } from "@/hooks/use-go-back";
import { useWorkoutsStore } from "@/store/workouts";
import { emptyWorkoutForm, type WorkoutData } from "@/utils/workout-form";

export default function NewWorkoutScreen() {
  const goBack = useGoBack();
  const addWorkout = useWorkoutsStore((state) => state.addWorkout);

  async function save(data: WorkoutData) {
    await addWorkout(data);
    goBack();
  }

  return (
    <WorkoutForm
      initialValues={emptyWorkoutForm()}
      submitLabel="Save workout"
      onSubmit={save}
    />
  );
}
