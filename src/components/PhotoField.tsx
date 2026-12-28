import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { showSettingsAlert } from "@/utils/permissions";
import { photoSource } from "@/utils/photos";

type Props = {
  photo: string | null;
  onChange: (photo: string | null) => void;
};

const OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ["images"],
  quality: 0.7,
};

export function PhotoField({ photo, onChange }: Props) {
  const theme = useTheme();
  const [message, setMessage] = useState<string | null>(null);

  function use(result: ImagePicker.ImagePickerResult) {
    // Closing the picker without a photo changes nothing.
    if (!result.canceled) onChange(result.assets[0].uri);
  }

  // The system photo picker needs no permission.
  async function choosePhoto() {
    setMessage(null);
    try {
      use(await ImagePicker.launchImageLibraryAsync(OPTIONS));
    } catch {
      setMessage("The photo could not be opened. Try another one.");
    }
  }

  async function takePhoto() {
    setMessage(null);
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setMessage(
          "Without the camera you can still choose a photo or save without one.",
        );
        if (!permission.canAskAgain) {
          showSettingsAlert(
            "Camera is off",
            "Allow the camera for RepLog in the settings to take a progress photo.",
          );
        }
        return;
      }
      use(await ImagePicker.launchCameraAsync(OPTIONS));
    } catch {
      setMessage("The camera could not be opened on this device.");
    }
  }

  const buttons = [
    { label: "Choose photo", onPress: choosePhoto },
    { label: "Take photo", onPress: takePhoto },
  ];

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.text }]}>Progress photo</Text>
      {photo ? (
        <Image
          source={photoSource(photo)}
          style={styles.photo}
          accessibilityLabel="Progress photo"
        />
      ) : null}
      <View style={styles.buttons}>
        {buttons.map((button) => (
          <Pressable
            key={button.label}
            onPress={button.onPress}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.button,
              { borderColor: theme.primary },
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.buttonText, { color: theme.primary }]}>
              {button.label}
            </Text>
          </Pressable>
        ))}
      </View>
      {photo ? (
        <Pressable
          onPress={() => onChange(null)}
          accessibilityRole="button"
          hitSlop={8}
          style={styles.remove}
        >
          <Text style={[styles.removeText, { color: theme.danger }]}>
            Remove photo
          </Text>
        </Pressable>
      ) : null}
      {message ? (
        <Text style={[styles.message, { color: theme.muted }]}>{message}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: Spacing.sm,
  },
  label: {
    fontSize: FontSize.small,
    fontWeight: "600",
  },
  photo: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: Radius.sm,
  },
  buttons: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  button: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: Radius.md,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  remove: {
    alignSelf: "flex-end",
  },
  removeText: {
    fontSize: FontSize.small,
    fontWeight: "600",
  },
  message: {
    fontSize: FontSize.small,
  },
  pressed: {
    opacity: 0.7,
  },
});
