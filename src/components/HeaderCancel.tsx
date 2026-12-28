import { Pressable, StyleSheet, Text } from "react-native";

import { FontSize } from "@/constants/theme";
import { useGoBack } from "@/hooks/use-go-back";
import { useTheme } from "@/hooks/use-theme";

export function HeaderCancel() {
  const theme = useTheme();
  const goBack = useGoBack();

  return (
    <Pressable onPress={goBack} accessibilityRole="button" hitSlop={8}>
      <Text style={[styles.text, { color: theme.primary }]}>Cancel</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: FontSize.body,
  },
});
