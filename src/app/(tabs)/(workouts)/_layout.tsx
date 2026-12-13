import { Link, Stack } from "expo-router";
import { StyleSheet, View } from "react-native";

import { FontSize, Spacing } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";

export const unstable_settings = {
  initialRouteName: "index",
};

export default function WorkoutsLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: "RepLog",
          headerRight: () => (
            <View style={styles.headerLinks}>
              <Link href="/about" style={[styles.link, { color: theme.primary }]}>
                About
              </Link>
              <Link
                href="/new-workout"
                style={[styles.link, styles.add, { color: theme.primary }]}
              >
                Add
              </Link>
            </View>
          ),
        }}
      />
      <Stack.Screen name="workout/[id]" options={{ title: "" }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  headerLinks: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  link: {
    fontSize: FontSize.body,
  },
  add: {
    fontWeight: "700",
  },
});
