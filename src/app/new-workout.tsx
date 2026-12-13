import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function NewWorkoutScreen() {
  const router = useRouter();
  const theme = useTheme();

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close} accessibilityRole="button" hitSlop={8}>
              <Text style={[styles.headerButton, { color: theme.primary }]}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />
      <View style={styles.box}>
        <Text style={[styles.title, { color: theme.text }]}>
          Log a new workout
        </Text>
        <Text style={[styles.message, { color: theme.muted }]}>
          Here you will add the workout type, duration, exercises and sets.
          The form comes next week.
        </Text>
        <Pressable
          onPress={close}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
            Done
          </Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    fontSize: FontSize.body,
  },
  box: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.md,
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: "700",
    textAlign: "center",
  },
  message: {
    fontSize: FontSize.body,
    textAlign: "center",
  },
  button: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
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
