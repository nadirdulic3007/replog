import * as Haptics from "expo-haptics";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
  type TextInputInstance,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ExerciseFields } from "@/components/ExerciseFields";
import { FilterChip } from "@/components/FilterChip";
import { FormField } from "@/components/FormField";
import { PhotoField } from "@/components/PhotoField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { WORKOUT_TYPES } from "@/types";
import { savePhoto } from "@/utils/photos";
import {
  toWorkoutData,
  validateWorkout,
  type ExerciseFormValues,
  type WorkoutData,
  type WorkoutFormValues,
} from "@/utils/workout-form";

type Props = {
  initialValues: WorkoutFormValues;
  submitLabel: string;
  onSubmit: (data: WorkoutData) => void | Promise<void>;
};

// Some devices cannot vibrate. The form also shows the result, so ignore that.
function vibrate(type: Haptics.NotificationFeedbackType) {
  Haptics.notificationAsync(type).catch(() => {});
}

export function WorkoutForm({ initialValues, submitLabel, onSubmit }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const dateRef = useRef<TextInputInstance>(null);
  const durationRef = useRef<TextInputInstance>(null);

  // Computed on every render, but shown only after the first press of Save.
  const allErrors = validateWorkout(values);
  const errors = submitted ? allErrors : {};

  function set<K extends keyof WorkoutFormValues>(
    key: K,
    value: WorkoutFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function changeExercise(index: number, exercise: ExerciseFormValues) {
    set(
      "exercises",
      values.exercises.map((e, i) => (i === index ? exercise : e)),
    );
  }

  function removeExercise(index: number) {
    set(
      "exercises",
      values.exercises.filter((_, i) => i !== index),
    );
  }

  async function save() {
    setSubmitted(true);
    if (saving) return;
    if (Object.keys(allErrors).length > 0) {
      vibrate(Haptics.NotificationFeedbackType.Error);
      return;
    }

    setSaving(true);
    try {
      const data = toWorkoutData(values);
      if (values.photo && values.photo !== initialValues.photo) {
        data.photo = await savePhoto(values.photo);
      }
      await onSubmit(data);
      vibrate(Haptics.NotificationFeedbackType.Success);
    } catch {
      Alert.alert("Could not save", "Your workout was not saved. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Spacing.lg + insets.bottom },
        ]}
      >
        <FormField
          label="Title"
          value={values.title}
          onChangeText={(title) => set("title", title)}
          placeholder="Push day"
          autoCapitalize="sentences"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => dateRef.current?.focus()}
          error={errors.title}
        />

        <View style={styles.group}>
          <Text style={[styles.label, { color: theme.text }]}>Type</Text>
          <View style={styles.chips}>
            {WORKOUT_TYPES.map((type) => (
              <FilterChip
                key={type}
                label={type}
                selected={values.type === type}
                onPress={() => set("type", type)}
              />
            ))}
          </View>
          {errors.type ? (
            <Text style={[styles.error, { color: theme.danger }]}>
              {errors.type}
            </Text>
          ) : null}
        </View>

        <FormField
          ref={dateRef}
          label="Date"
          value={values.date}
          onChangeText={(date) => set("date", date)}
          placeholder="YYYY-MM-DD"
          keyboardType="numbers-and-punctuation"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => durationRef.current?.focus()}
          error={errors.date}
        />

        <FormField
          ref={durationRef}
          label="Duration (minutes)"
          value={values.durationMin}
          onChangeText={(durationMin) => set("durationMin", durationMin)}
          placeholder="60"
          keyboardType="decimal-pad"
          error={errors.durationMin}
        />

        <Text style={[styles.heading, { color: theme.text }]}>Exercises</Text>
        {values.exercises.map((exercise, index) => (
          <ExerciseFields
            key={index}
            number={index + 1}
            value={exercise}
            errors={errors.exercises?.[index]}
            onChange={(next) => changeExercise(index, next)}
            onRemove={() => removeExercise(index)}
          />
        ))}
        <Pressable
          onPress={() =>
            set("exercises", [...values.exercises, { name: "", sets: "" }])
          }
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            styles.outline,
            { borderColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.buttonText, { color: theme.primary }]}>
            Add exercise
          </Text>
        </Pressable>

        <PhotoField
          photo={values.photo}
          onChange={(photo) => set("photo", photo)}
        />

        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.text }]}>
            Add notes
          </Text>
          <Switch
            value={values.hasNotes}
            onValueChange={(hasNotes) => set("hasNotes", hasNotes)}
            accessibilityLabel="Add notes"
            trackColor={{ true: theme.primary }}
          />
        </View>
        {values.hasNotes ? (
          <FormField
            label="Notes"
            value={values.notes}
            onChangeText={(notes) => set("notes", notes)}
            placeholder="How did it go?"
            multiline
            style={styles.notes}
            error={errors.notes}
          />
        ) : null}

        <Pressable
          onPress={save}
          disabled={saving}
          accessibilityRole="button"
          accessibilityState={{ busy: saving, disabled: saving }}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          {saving ? (
            <ActivityIndicator color={theme.onPrimary} />
          ) : (
            <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
              {submitLabel}
            </Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: Spacing.md,
    gap: Spacing.md,
  },
  group: {
    gap: Spacing.sm,
  },
  label: {
    fontSize: FontSize.small,
    fontWeight: "600",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  error: {
    fontSize: FontSize.small,
  },
  heading: {
    fontSize: FontSize.title,
    fontWeight: "700",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switchLabel: {
    fontSize: FontSize.body,
  },
  notes: {
    minHeight: 96,
    textAlignVertical: "top",
  },
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.md,
  },
  outline: {
    borderWidth: 1,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.7,
  },
});
