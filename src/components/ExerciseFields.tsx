import { useRef } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from "react-native";

import { FormField } from "@/components/FormField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { ExerciseErrors, ExerciseFormValues } from "@/utils/workout-form";

type Props = {
  number: number;
  value: ExerciseFormValues;
  errors?: ExerciseErrors;
  onChange: (value: ExerciseFormValues) => void;
  onRemove: () => void;
};

export function ExerciseFields({
  number,
  value,
  errors,
  onChange,
  onRemove,
}: Props) {
  const theme = useTheme();
  const setsRef = useRef<TextInputInstance>(null);

  return (
    <View style={[styles.box, { borderColor: theme.border }]}>
      <FormField
        label={`Exercise ${number}`}
        value={value.name}
        onChangeText={(name) => onChange({ ...value, name })}
        placeholder="Bench press"
        autoCapitalize="sentences"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => setsRef.current?.focus()}
        error={errors?.name}
      />
      <FormField
        ref={setsRef}
        label="Sets (weight x reps, with a space between sets)"
        value={value.sets}
        onChangeText={(sets) => onChange({ ...value, sets })}
        placeholder="60x8 62,5x6"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
        error={errors?.sets}
      />
      <Pressable
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={`Remove exercise ${number}`}
        hitSlop={8}
        style={styles.remove}
      >
        <Text style={[styles.removeText, { color: theme.danger }]}>Remove</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    gap: Spacing.sm,
    padding: Spacing.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.md,
  },
  remove: {
    alignSelf: "flex-end",
  },
  removeText: {
    fontSize: FontSize.small,
    fontWeight: "600",
  },
});
