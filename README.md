# Börse Stuttgart wrapper app

Minimal React Native / Expo app that wraps the Börse Stuttgart web app, renders a native right-side drawer menu, and supports a deep link to the Events screen.

## Setup & running

```bash
npm install
npx expo run:android   # or npx expo run:ios
```

## Framework & architecture

- **Expo + Expo Router** — fast iteration, simple native capability configuration (deep links, splash screen, icons). File-based routing via [expo-router](https://docs.expo.dev/router/introduction/).
- **TypeScript** — strict mode enabled for all source files.
- **Single-screen architecture** — `app/index.tsx` is the only screen; all navigation happens by changing the URL loaded in the WebView.

### Navigation

- A single `Stack` navigator in `app/_layout.tsx` with a custom branded header (`CustomHeader`).
- The header shows "Börse Stuttgart" centered with a hamburger menu icon on the right.
- `MenuDrawer` is rendered as an overlay above the Stack.

### WebView wrapper

`src/components/WebView/WebView.tsx` wraps `react-native-webview`:
- Accepts a `url` prop.
- Sets `userAgent="bsgapp"` for the embedded/mobile website variant.
- Shows a full-screen spinner on first load, a Reanimated-powered progress bar on subsequent navigations, and a retry UI on errors.
- An `ErrorBoundary` in `_layout.tsx` catches unexpected JS crashes and shows a branded recovery screen.

## Menu rendering approach

### Menu data

`src/services/menuApi.ts` fetches the menu configuration from the BSG API endpoint. The JSON response is recursively parsed into a nested tree of `MenuItem` objects (`src/types/menu.ts`). Falls back to a built-in menu (Market Overview + Events) on failure.

### State management

`src/store/useMenuStore.ts` — a [Zustand](https://github.com/pmndrs/zustand) store managing:
- `menuItems` — nested menu tree
- `currentUrl` — URL currently displayed in the WebView
- `isMenuOpen` — drawer visibility
- `loading` / `error` — menu fetch state

Components use individual selectors to minimize re-renders.

### Drawer UI

`src/components/MenuDrawer/MenuDrawer.tsx`:
- Full-screen right-side sliding drawer using `react-native-reanimated` layout animations (`SlideInRight` / `SlideOutRight`).
- Supports arbitrarily nested menu items via a recursive `MenuItemRow` component.
- Highlights the currently active URL; closes automatically on item selection.

## Deep link handling

- **Scheme**: `bsgapp` (configured in `app.json`).
- **Mapping**: `app/+native-intent.tsx` redirects all deep links to `/`. The `index.tsx` screen listens for deep links via `expo-linking` and maps them through `DEEP_LINK_MAP` in `src/constants.ts`.
- Opening `bsgapp://events` loads `https://www.boerse-stuttgart.de/de-de/anlegerclub/events/` in the WebView.

## Branding & splash

- Brand color: **rgb(100, 50, 250)** (`#6432FA`).
- Splash screen configured in `app.json` via `expo-splash-screen` — brand color background with centered logo.
