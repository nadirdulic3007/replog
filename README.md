# RepLog

RepLog is a personal workout log where each session is saved with its exercises, sets and an optional progress photo taken with the phone camera. Users look back at their past sessions and see how their training changes over time.

## Screenshots

<p>
  <img src="docs/home-light.jpg" alt="Home in light mode" width="300" />
  <img src="docs/home-dark.jpg" alt="Home in dark mode" width="300" />
</p>

## Run it

```bash
npm install
npx expo start
```

Open the app with Expo Go (SDK 58) by scanning the QR code, or press `w` for the browser version.

## Features

- [x] First static screens from mock data (workout list with cards, workout details component)
- [x] Consistent theme (light and dark) and responsive layout
- [x] Workout list with empty and loading states (FlatList grid, filter and sort chips, long press to delete)
- [x] Workout details screen (`/workout/[id]`), About screen and not-found screen
- [x] Tabs (Workouts, Stats) with a Stack in each, and a New workout modal
- [x] Add, edit and delete a workout with form validation (one form for both, errors after the first Save)
- [x] Global state: one Zustand store that every screen reads
- [x] Data saved on the device (AsyncStorage), so workouts survive a restart
- [x] Progress photo with the camera or gallery, and a vibration when a workout is saved or has errors
- [ ] Sign-up, login and data in Supabase
- [ ] Android APK with icon and splash screen

## Workout form

| Field | Input | Keyboard | Rule |
|---|---|---|---|
| Title | text | default, Next | not empty |
| Type | choice (chips) | none | one of push, pull, legs, cardio, full body |
| Date | text (`YYYY-MM-DD`) | numbers and punctuation, Next | a real date, not in the future |
| Duration | number | decimal pad | more than 0, at most 600 minutes, `11,5` and `11.5` both work |
| Exercises | text for the name, text for the sets | default, Next | a name, and sets written as `60x8 62,5x6` |
| Notes | switch and text | default | not empty when the switch is on |

The id is created by the app, and the date starts as today.

## State

| State | Used by | Where |
|---|---|---|
| `workouts` | list, details, edit form, stats, new workout | global (`src/store/workouts.ts`) |
| `hydrated` (saved data was read) | list, details, edit form, stats | global, not saved |
| `filter`, `sort` | list | local |
| form `values`, `submitted`, `saving` | workout form | local |
| totals, longest workout, filtered list, form errors | list, stats, form | not state, computed during render |

Each selector returns one value. A selector that returns a new object, such as `(s) => ({ workouts: s.workouts, hydrated: s.hydrated })`, fails with "Maximum update depth exceeded", because the object is different on every call and Zustand thinks the state changed each time.

## Saved on the device

Saved with the Zustand `persist` middleware in AsyncStorage, under the key `replog-workouts`:

- `workouts`: everything the user created or changed. Sample photos are saved by name, because the number that `require()` returns can change in the next build.

Not saved:

- totals, longest workout and the filtered list: derived from `workouts`
- `filter` and `sort`: only for one screen, a fresh start is fine
- form values and errors: only for one screen
- `hydrated` and `saving`: only true for the running app

"Reset to sample workouts" on the About screen clears the saved data, to test the first start again.

## Device feature

In the workout form the user adds a progress photo, either chosen from the gallery or taken with the camera.

- Choosing a photo opens the system picker, which needs no permission.
- "Take photo" asks for the camera permission when it is tapped, never when the app starts. If the user refuses, the form explains it and the workout can still be saved. Once the system stops asking, the app offers to open the settings.
- When the workout is saved, the photo is copied from the cache to the app's documents folder and its file name is saved with the workout. On the web a picked photo is gone after a reload.
