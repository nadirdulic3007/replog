import { Alert, Pressable, ScrollView, StyleSheet, Text } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { resetWorkouts } from "@/store/workouts";

export default function AboutScreen() {
  const theme = useTheme();

  function confirmReset() {
    Alert.alert(
      "Reset workouts?",
      "Your saved workouts will be removed and the sample workouts put back.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Reset", style: "destructive", onPress: resetWorkouts },
      ],
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: theme.text }]}>RepLog</Text>
      <Text style={[styles.text, { color: theme.text }]}>
        RepLog is a personal workout log. Each session is saved with its
        exercises, sets and an optional progress photo, so you can look back
        and see how your training changes over time.
      </Text>
      <Text style={[styles.text, { color: theme.muted }]}>
        Semester project for IT 3003 Cross-Platform Development.
      </Text>
      <Pressable
        onPress={confirmReset}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          { borderColor: theme.danger },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonText, { color: theme.danger }]}>
          Reset to sample workouts
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: "700",
  },
  text: {
    fontSize: FontSize.body,
    lineHeight: 24,
  },
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.lg,
    borderWidth: 1,
    borderRadius: Radius.md,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.7,
  },
});
