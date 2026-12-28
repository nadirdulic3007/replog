/*
Navigator tree

Root Stack
├── (tabs)                     NativeTabs, no header of its own
│   ├── (workouts)             Stack (tab "Workouts")
│   │   ├── index              /             workout list
│   │   └── workout/[id]       /workout/w6   workout details
│   └── stats                  Stack (tab "Stats")
│       └── index              /stats        totals and longest workout
├── new-workout                /new-workout  modal, covers the tabs
├── edit-workout/[id]          /edit-workout/w6  modal, covers the tabs
├── about                      /about        covers the tabs
└── +not-found                 covers the tabs
*/
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

import { HeaderCancel } from "@/components/HeaderCancel";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useWorkoutsStore } from "@/store/workouts";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const load = useWorkoutsStore((state) => state.load);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="new-workout"
          options={{
            title: "New workout",
            presentation: "modal",
            headerLeft: () => <HeaderCancel />,
          }}
        />
        <Stack.Screen
          name="edit-workout/[id]"
          options={{
            title: "Edit workout",
            presentation: "modal",
            headerLeft: () => <HeaderCancel />,
          }}
        />
        <Stack.Screen name="about" options={{ title: "About RepLog" }} />
        <Stack.Screen name="+not-found" options={{ title: "Not found" }} />
      </Stack>
    </>
  );
}
