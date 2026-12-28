import type { ImageSourcePropType } from "react-native";

// require() gives a number that can change in the next build, so workouts save
// one of these names instead.
const SAMPLE_PHOTOS: Record<string, ImageSourcePropType> = {
  "sample:bench-press": require("@/assets/images/workouts/bench-press.jpg"),
  "sample:squat": require("@/assets/images/workouts/squat.jpg"),
  "sample:pull-ups": require("@/assets/images/workouts/pull-ups.jpg"),
  "sample:running": require("@/assets/images/workouts/running.jpg"),
  "sample:dips": require("@/assets/images/workouts/dips.jpg"),
  "sample:deadlift": require("@/assets/images/workouts/deadlift.jpg"),
};

export function photoSource(photo: string): ImageSourcePropType {
  return SAMPLE_PHOTOS[photo] ?? { uri: photo };
}
