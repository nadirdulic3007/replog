import type { Workout } from "@/types";
import type { WorkoutData } from "@/utils/workout-form";

import { workouts as sampleWorkouts } from "./workouts";

let workouts: Workout[] = sampleWorkouts;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchWorkouts(
  options: { fail?: boolean } = {},
): Promise<Workout[]> {
  await wait(800);
  if (options.fail) throw new Error("Could not load workouts");
  return [...workouts];
}

export function getWorkout(id: string): Workout | undefined {
  return workouts.find((workout) => workout.id === id);
}

export async function saveWorkout(data: WorkoutData): Promise<Workout> {
  await wait(600);
  const workout: Workout = { ...data, id: String(Date.now()) };
  workouts = [workout, ...workouts];
  return workout;
}

export async function updateWorkout(
  id: string,
  data: WorkoutData,
): Promise<Workout> {
  await wait(600);
  const old = getWorkout(id);
  if (!old) throw new Error(`There is no workout with id ${id}`);
  const updated: Workout = { ...old, ...data };
  workouts = workouts.map((w) => (w.id === id ? updated : w));
  return updated;
}

export async function deleteWorkout(id: string): Promise<void> {
  await wait(300);
  workouts = workouts.filter((w) => w.id !== id);
}
