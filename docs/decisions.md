# Decisions

| Decision | Why |
|---|---|
| React Native + Expo, TypeScript | One codebase for iPhone and Android. It can be developed on Windows, and it builds on React experience. |
| Expo SDK 58 | Latest stable SDK, and the one the App Store's Expo Go supports (checked 24 December 2026). |
| Native folders are generated | `ios/` and `android/` are created during each build and never edited by hand. Native settings live in `app.json`. |
| GitHub Actions for app builds | Its Mac runners build the iPhone app without a Mac or a paid Apple account. Standard runners are free for public repositories. |
| AltStore for iPhone | Free. It signs the app with a personal Apple ID, and must refresh it every 7 days. |
| App ID `com.mahmoudabdelsabour.masroofy` | Must never change. A new ID would install as a separate app without the old data. |

## Planned for the data layer

- Data stays on the phone in SQLite, using `expo-sqlite` and Drizzle ORM.
- Money is stored as whole piasters and gold as whole milligrams, never as decimals.
- Every record has a UUID and `created_at`, `updated_at` and `deleted_at`, so sync can be added later.
- Every transaction keeps its original currency and that day's exchange rate.
