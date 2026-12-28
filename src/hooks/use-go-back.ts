import { useRouter } from "expo-router";

// Goes back, or to the list when the screen was opened from a direct link.
export function useGoBack() {
  const router = useRouter();

  return () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };
}
