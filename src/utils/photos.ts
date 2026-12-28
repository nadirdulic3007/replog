import { File, Paths } from "expo-file-system";
import { Platform, type ImageSourcePropType } from "react-native";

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
  const sample = SAMPLE_PHOTOS[photo];
  if (sample) return sample;
  // A full address: a photo that was just picked, or any photo on the web.
  if (photo.includes(":")) return { uri: photo };
  return { uri: new File(Paths.document, photo).uri };
}

// The picker puts the photo in the cache, which the system may empty, so copy
// it to the app's documents. Only the file name is saved, because the path of
// the documents folder can change when the app is updated.
export async function savePhoto(uri: string): Promise<string> {
  if (Platform.OS === "web") return uri;

  const picked = new File(uri);
  const name = `workout-${Date.now()}${picked.extension || ".jpg"}`;
  await picked.copy(new File(Paths.document, name));
  return name;
}
