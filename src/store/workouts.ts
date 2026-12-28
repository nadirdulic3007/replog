import { create } from "zustand";

import * as api from "@/data/api";
import type { Workout } from "@/types";
import type { WorkoutData } from "@/utils/workout-form";

type WorkoutsState = {
  workouts: Workout[];
  status: "idle" | "loading" | "error" | "ready";
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addWorkout: (data: WorkoutData) => Promise<void>;
  updateWorkout: (id: string, data: WorkoutData) => Promise<void>;
  deleteWorkout: (id: string) => Promise<void>;
};

export const useWorkoutsStore = create<WorkoutsState>()((set, get) => ({
  workouts: [],
  status: "idle",

  load: async () => {
    if (get().status === "loading") return;
    set({ status: "loading" });
    try {
      set({ workouts: await api.fetchWorkouts(), status: "ready" });
    } catch {
      set({ status: "error" });
    }
  },

  // Keeps the list on screen while it loads. The screen handles a failure.
  refresh: async () => {
    set({ workouts: await api.fetchWorkouts() });
  },

  addWorkout: async (data) => {
    const workout = await api.saveWorkout(data);
    set((state) => ({ workouts: [workout, ...state.workouts] }));
  },

  updateWorkout: async (id, data) => {
    const updated = await api.updateWorkout(id, data);
    set((state) => ({
      workouts: state.workouts.map((w) => (w.id === id ? updated : w)),
    }));
  },

  deleteWorkout: async (id) => {
    await api.deleteWorkout(id);
    set((state) => ({ workouts: state.workouts.filter((w) => w.id !== id) }));
  },
}));

export function useWorkout(id: string): Workout | undefined {
  return useWorkoutsStore((state) => state.workouts.find((w) => w.id === id));
}
