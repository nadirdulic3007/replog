import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { sampleWorkouts } from "@/data/sample-workouts";
import type { Workout } from "@/types";
import type { WorkoutData } from "@/utils/workout-form";

type WorkoutsState = {
  workouts: Workout[];
  // False until the saved workouts are read from the device. Not saved.
  hydrated: boolean;
  addWorkout: (data: WorkoutData) => void;
  updateWorkout: (id: string, data: WorkoutData) => void;
  deleteWorkout: (id: string) => void;
};

export const useWorkoutsStore = create<WorkoutsState>()(
  persist(
    (set) => ({
      workouts: sampleWorkouts,
      hydrated: false,

      addWorkout: (data) =>
        set((state) => ({
          workouts: [{ ...data, id: String(Date.now()) }, ...state.workouts],
        })),

      updateWorkout: (id, data) =>
        set((state) => ({
          workouts: state.workouts.map((w) =>
            w.id === id ? { ...w, ...data } : w,
          ),
        })),

      deleteWorkout: (id) =>
        set((state) => ({
          workouts: state.workouts.filter((w) => w.id !== id),
        })),
    }),
    {
      name: "replog-workouts",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ workouts: state.workouts }),
      version: 1,
      onRehydrateStorage: () => () => {
        useWorkoutsStore.setState({ hydrated: true });
      },
    },
  ),
);

export function useWorkout(id: string): Workout | undefined {
  return useWorkoutsStore((state) => state.workouts.find((w) => w.id === id));
}

export async function resetWorkouts() {
  await useWorkoutsStore.persist.clearStorage();
  useWorkoutsStore.setState({ workouts: sampleWorkouts });
}
