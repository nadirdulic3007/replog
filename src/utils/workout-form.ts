import type { Exercise, Workout, WorkoutSet, WorkoutType } from "@/types";

export type ExerciseFormValues = {
  name: string;
  sets: string;
};

export type WorkoutFormValues = {
  title: string;
  type: WorkoutType | null;
  date: string;
  durationMin: string;
  exercises: ExerciseFormValues[];
  hasNotes: boolean;
  notes: string;
  photo: string | null;
};

export type ExerciseErrors = { name?: string; sets?: string };

export type WorkoutFormErrors = {
  title?: string;
  type?: string;
  date?: string;
  durationMin?: string;
  notes?: string;
  // One entry per wrong exercise, keyed by its position in the form.
  exercises?: Record<number, ExerciseErrors>;
};

export type WorkoutData = Omit<Workout, "id">;

const MAX_MINUTES = 600;

export function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function emptyWorkoutForm(): WorkoutFormValues {
  return {
    title: "",
    type: null,
    date: today(),
    durationMin: "",
    exercises: [],
    hasNotes: false,
    notes: "",
    photo: null,
  };
}

// Accepts a comma or a dot: "11,5" and "11.5" are both 11.5.
export function parseNumber(text: string): number {
  const clean = text.trim().replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(clean) ? Number(clean) : NaN;
}

// "60x8 62,5x6" becomes two sets. Returns null when any part is not a set.
export function parseSets(text: string): WorkoutSet[] | null {
  const parts = text.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return null;

  const sets: WorkoutSet[] = [];
  for (const part of parts) {
    const match = /^(\d+(?:[.,]\d+)?)[x×](\d+),?$/i.exec(part);
    if (!match) return null;
    const reps = Number(match[2]);
    if (reps < 1) return null;
    sets.push({ weightKg: parseNumber(match[1]), reps });
  }
  return sets;
}

function isRealDate(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const date = new Date(`${iso}T00:00:00Z`);
  // JavaScript moves 2026-02-30 to 2 March, so compare with what was typed.
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso);
}

export function validateWorkout(
  values: WorkoutFormValues,
  todayDate = today(),
): WorkoutFormErrors {
  const errors: WorkoutFormErrors = {};

  if (values.title.trim() === "") errors.title = "Enter a title.";
  if (values.type === null) errors.type = "Choose a workout type.";

  const date = values.date.trim();
  if (date === "") {
    errors.date = "Enter a date.";
  } else if (!isRealDate(date)) {
    errors.date = "Enter a real date as YYYY-MM-DD.";
  } else if (date > todayDate) {
    errors.date = "The date cannot be in the future.";
  }

  const minutes = parseNumber(values.durationMin);
  if (values.durationMin.trim() === "") {
    errors.durationMin = "Enter the duration in minutes.";
  } else if (Number.isNaN(minutes)) {
    errors.durationMin = "Enter a number, for example 45.";
  } else if (minutes <= 0) {
    errors.durationMin = "The duration must be more than 0.";
  } else if (minutes > MAX_MINUTES) {
    errors.durationMin = `The duration can be at most ${MAX_MINUTES} minutes.`;
  }

  values.exercises.forEach((exercise, index) => {
    const row: ExerciseErrors = {};
    if (exercise.name.trim() === "") row.name = "Enter the exercise name.";
    if (parseSets(exercise.sets) === null) {
      row.sets = "Write each set as weight x reps, for example 60x8.";
    }
    if (row.name || row.sets) {
      errors.exercises = { ...errors.exercises, [index]: row };
    }
  });

  if (values.hasNotes && values.notes.trim() === "") {
    errors.notes = "Write a note or turn notes off.";
  }

  return errors;
}

export function toFormValues(workout: Workout): WorkoutFormValues {
  return {
    title: workout.title,
    type: workout.type,
    date: workout.date,
    durationMin: String(workout.durationMin),
    exercises: workout.exercises.map((exercise) => ({
      name: exercise.name,
      sets: exercise.sets.map((s) => `${s.weightKg}x${s.reps}`).join(" "),
    })),
    hasNotes: workout.notes !== undefined,
    notes: workout.notes ?? "",
    photo: workout.photo ?? null,
  };
}

// Call this only after validateWorkout found no errors.
export function toWorkoutData(values: WorkoutFormValues): WorkoutData {
  if (values.type === null) throw new Error("The workout type is missing");

  const exercises: Exercise[] = values.exercises.map((exercise) => ({
    name: exercise.name.trim(),
    sets: parseSets(exercise.sets) ?? [],
  }));

  return {
    title: values.title.trim(),
    type: values.type,
    date: values.date.trim(),
    durationMin: parseNumber(values.durationMin),
    exercises,
    notes: values.hasNotes ? values.notes.trim() : undefined,
    photo: values.photo ?? undefined,
  };
}
