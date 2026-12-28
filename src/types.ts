import type { ImageSourcePropType } from "react-native";

export const WORKOUT_TYPES = [
  "push",
  "pull",
  "legs",
  "cardio",
  "full body",
] as const;

export type WorkoutType = (typeof WORKOUT_TYPES)[number];

export type WorkoutSet = {
  weightKg: number;
  reps: number;
};

export type Exercise = {
  name: string;
  sets: WorkoutSet[];
};

export type Workout = {
  id: string;
  title: string;
  date: string;
  type: WorkoutType;
  durationMin: number;
  exercises: Exercise[];
  notes?: string;
  photo?: ImageSourcePropType;
};
