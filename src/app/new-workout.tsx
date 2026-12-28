import { WorkoutForm } from "@/components/WorkoutForm";
import { saveWorkout } from "@/data/api";
import { useGoBack } from "@/hooks/use-go-back";
import { emptyWorkoutForm, type WorkoutData } from "@/utils/workout-form";

export default function NewWorkoutScreen() {
  const goBack = useGoBack();

  async function save(data: WorkoutData) {
    await saveWorkout(data);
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
