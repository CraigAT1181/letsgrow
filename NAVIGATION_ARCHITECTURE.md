# LocalSocial Navigation Architecture

Read-only inspection of the LocalSocial Expo app. This document describes the implementation as it exists and identifies files/configuration to copy or adapt in a fresh Expo app. It is an implementation map; LocalSocial product screens and Supabase setup are not required for the navigation structure.

## Architecture overview

LocalSocial uses Expo Router file-based routing:

```text
Root Stack (src/app/_layout.js)
├── (auth) Stack (src/app/(auth)/_layout.js)
│   ├── welcome/index
│   ├── sign-in
│   └── register
└── (app) Drawer (src/app/(app)/_layout.js)
    ├── (tabs) bottom Tabs (src/app/(app)/(tabs)/_layout.js)
    │   ├── Pub (index.js)
    │   ├── Discover nested Stack ((discover)/_layout.js)
    │   │   ├── Discover (discover.js)
    │   │   └── entity detail (entity/[type]/[id].js)
    │   ├── Events (events.js)
    │   └── Messages (messages.js)
    ├── profile
    ├── community
    ├── saved-posts
    ├── notifications
    └── settings
```

Parenthesized route groups organize layouts without adding the group name to public paths. Adapt route names and any redirects/navigation targets if the gardening app has a different route tree.

## Root Stack and auth guard

**`src/app/_layout.js`** wraps the app in `AuthProvider`, then renders `RootNavigator`. While `useAuth().status` is `loading`, it shows an activity indicator in a top-edge `SafeAreaView`. Otherwise, a headerless Expo Router `<Stack>` contains two `Stack.Protected` groups: `(app)` guarded by `status === "signed_in"`, and `(auth)` guarded by `status === "signed_out"`. Redirect targets are the auth group and LocalSocial Discover route respectively.

**`src/contexts/AuthContext.js`** exposes `status`, `session`, and `user`, restores the session with Supabase `getSession()`, and listens for `onAuthStateChange`. It also loads LocalSocial profiles, settings, and memberships through `src/services/userDataService.js`; that extra data layer is product-specific. A fresh app can replace this with its own auth provider, as long as the root guard receives a stable loading/signed-in/signed-out state.

The sign-in and registration screens also redirect signed-in users to Discover. They invoke Supabase auth directly. The Drawer account header invokes Supabase sign-out. Replace those backend-specific operations if needed.

## Drawer

**`src/app/(app)/_layout.js`** imports `Drawer`, `DrawerContentScrollView`, and `DrawerItemList` from `expo-router/drawer`. It starts at `(tabs)`, hides the navigator header, and supplies custom drawer content. The custom content places an account header above Expo Router's standard item list.

The account header shows a display name, optional avatar, email, sign-out action, pending indicator, and sign-out error. It reads Supabase user metadata and signs out through `src/lib/supabase.js`; adapt this for the new app's account model. `(tabs)` and `profile` are hidden from the drawer list. Community, Saved Posts, Notifications, and Settings appear with Ionicons. Styles are local to the layout and use shared tokens.

## Bottom Tabs and nested Stack

**`src/app/(app)/(tabs)/_layout.js`** uses Expo Router `<Tabs>` with headers hidden and screens for Pub, Discover, Events, and Messages. Each screen sets a title and focused/unfocused Ionicons.

There is **no custom tab-bar component** in this project: Expo Router renders the standard tab bar; only the icons are customized.

**`src/app/(app)/(tabs)/(discover)/_layout.js`** provides a nested headerless `<Stack>` for Discover and entity-detail routes. It exports `unstable_settings.anchor = "discover"` so Discover is the nested stack anchor.

## Shared navigation UI and styling

- **`src/components/AppHeader.js`** is the shared screen header. Its `navigationMode` supports opening a parent Drawer (`drawer`), navigating to `(tabs)` (`tabs`), and `router.back()` (`back`). Drawer mode walks parent navigators to find `openDrawer()`. Retain the corresponding layout nesting or adapt these destinations.
- **`src/components/AppText.js`** is used by root loading UI and drawer account content. It relies on the color and typography tokens.
- **`src/constants/colors.js`**, **`src/constants/spacing.js`**, and **`src/constants/typography.js`** provide shared colors, spacing, radius/layout dimensions, and text variants used by the header, drawer, and root loading screen.
- **`src/components/Button.js`** and **`src/components/PasswordInput.js`** support auth screens rather than the navigators themselves; copy them only if reusing those screens.
- The root uses `SafeAreaView` from `react-native-safe-area-context`. No explicit `SafeAreaProvider` is present in the inspected source.

## Files to copy or adapt

### Minimum navigation shell

| Source | Action | Purpose |
|---|---|---|
| `src/app/_layout.js` | Adapt | Root Stack, provider placement, auth guards, loading view, safe area. |
| `src/app/(app)/_layout.js` | Adapt | Drawer routes, custom content/account header; replace Supabase and LocalSocial routes. |
| `src/app/(app)/(tabs)/_layout.js` | Adapt | Bottom tabs, titles, and icons. |
| `src/app/(auth)/_layout.js` | Copy/adapt | Headerless auth Stack. |
| `src/contexts/AuthContext.js` | Adapt/replace | Auth state consumed by guards; current implementation is Supabase- and LocalSocial-specific. |
| `src/components/AppHeader.js` | Adapt | Drawer/back/tab controls and destinations. |
| `src/components/AppText.js` | Copy/adapt | Shared text rendering for root and drawer. |
| `src/constants/colors.js` | Adapt | Navigation chrome colors. |
| `src/constants/spacing.js` | Adapt | Spacing, radius, and layout tokens. |
| `src/constants/typography.js` | Adapt | Shared text sizes and weights. |

### Route files required by the current layouts

Create or adapt route files matching every screen declared in a layout:

- `src/app/(auth)/index.js`, `sign-in.js`, `register.js`.
- `src/app/(app)/(tabs)/index.js`, `events.js`, `messages.js`.
- `src/app/(app)/(tabs)/(discover)/_layout.js`, `discover.js`, and `entity/[type]/[id].js` if retaining the nested detail stack.
- `src/app/(app)/profile.js`, `community.js`, `saved-posts.js`, `notifications.js`, and `settings.js`.

The screen contents are LocalSocial-specific and can be replaced with gardening-app screens. Keep route declarations and files aligned; update all redirects, `AppHeader` modes, and paths when route names change.

## Dependencies and inspected versions

These values are from this project's `package.json` and lockfile. Use the Expo installer for the SDK chosen by the new project; these exact versions are specific to the inspected SDK 58 tree.

| Package | Declared | Lockfile version | Role |
|---|---:|---:|---|
| `expo` | `~58.1.3` | `58.1.3` | SDK baseline. |
| `expo-router` | `~58.1.0` | `58.1.0` | File routing and Stack/Drawer/Tabs. |
| `react` | `19.3.0` | `19.3.0` | UI runtime. |
| `react-native` | `0.88.2` | `0.88.2` | Native UI runtime. |
| `@expo/vector-icons` | `^15.0.2` | `15.1.1` | Ionicons. |
| `react-native-drawer-layout` | Transitive | `4.2.13` | Expo Router Drawer dependency. |
| `standard-navigation` | Transitive | `0.0.5` | Expo Router navigation dependency. |
| `react-native-gesture-handler` | `~3.3.0` | `3.3.0` | Gesture support. |
| `react-native-reanimated` | `4.7.1` | `4.7.1` | Navigation animations. |
| `react-native-worklets` | `0.13.0` | `0.13.0` | Reanimated 4 runtime dependency. |
| `react-native-screens` | `~4.31.0` | `4.31.0` | Native screen containers. |
| `react-native-safe-area-context` | `~5.11.1` | `5.11.1` | Safe-area layout. |
| `expo-linking` | `~58.0.17` | `58.0.17` | Router linking integration. |
| `expo-constants` | `~58.0.16` | `58.0.16` | Expo runtime configuration. |
| `react-dom` | `19.3.0` | `19.3.0` | Web renderer. |
| `react-native-web` | `^0.21.4` | `0.21.4` | Web support, if needed. |

The inspected lockfile has no standalone `@react-navigation/*` package entries. The app imports navigators from Expo Router; this Router version's lockfile includes `react-native-drawer-layout` and `standard-navigation`. Do not add older React Navigation packages based only on outdated Router examples.

Supabase, SQLite, maps, and other feature-specific dependencies are not needed for this navigation structure.

## Fresh-project configuration

1. Create the app with the chosen Expo SDK and install Router/native peers with that SDK's supported Expo installer. For this inspected tree the versions were Expo `~58.1.3` and Expo Router `~58.1.0`; run `npx expo install --check` after setup.
2. Set `package.json` `main` to `expo-router/entry`.
3. Add the `expo-router` config plugin in `app.json`/app config and choose a unique `scheme` for deep links.
4. Put layouts and routes under `src/app/` using the group and nested-layout structure above.
5. Place an auth provider above the root Stack, or replace the guards with the new app's session state.
6. Keep Gesture Handler, Reanimated, Worklets, Screens, and Safe Area Context versions compatible with the chosen SDK. This repository has no custom Babel or Metro config; use the selected SDK's default setup unless its documentation calls for additional configuration.
7. This project uses JavaScript (`.js`). Rename or rewrite route files if the new project uses another language or route root.

## LocalSocial-specific pieces to replace

Do not copy Supabase setup/sign-out logic, LocalSocial profile/settings/membership loading, account metadata fallbacks, branding, or community screens unless the gardening app independently needs them. The reusable foundation is the file-based layout hierarchy, protected-route placement, custom drawer-content pattern, standard tabs with icon callbacks, shared header navigation modes, and supporting style tokens.
