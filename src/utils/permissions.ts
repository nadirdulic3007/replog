import { Alert, Linking } from "react-native";

// For when the system no longer asks, so only the settings can change it.
export function showSettingsAlert(title: string, message: string) {
  Alert.alert(title, message, [
    { text: "Not now", style: "cancel" },
    { text: "Open settings", onPress: () => Linking.openSettings() },
  ]);
}
