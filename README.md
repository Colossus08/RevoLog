# RevoLog — Hoppers Crossing

A zero-server, offline-first static website (PWA) for planning and logging workouts around **Revo Fitness Hoppers Crossing**.

No backend, no database, no build step required. All data saves in your browser's `localStorage`.

## What's Inside
- **Train** — Fast mobile-first logger with kg/reps, warm-up toggle, inline previous-session numbers, progressive overload hints, floating rest timer, and a **⇄ Swap** button when a machine is taken.
- **Generate** — Build Push / Pull / Legs / Upper / Lower / Full Body sessions for 30 / 45 / 60 min, grouped by gym zone so you don't walk back and forth across the floor. Includes **Busy gym mode** and an optional **HIITFIT finisher**.
- **My Gym** — Pre-loaded with Hoppers Crossing equipment (10 squat racks, 2 Smith machines, dumbbells up to 60 kg, pin/plate-loaded machines, cables, turf, cardio, Studio & Recovery). Toggle machines on/off, add custom ones, and save seat/pin notes.
- **History & Backup** — Logged sessions, estimated 1RM personal bests, and **Export / Import JSON** so you can move data between phone and laptop without a server.
- **Plate Calculator** — Quick metric (kg) plate breakdown for 20 kg / 15 kg bars.

## Cloud Sync & Hosting (GitHub Pages + Firebase)
Follow [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) (~5 minutes) to:
1. Turn on free **Firebase Auth (Google Sign-In)** + **Firestore** (locks data to your Google UID).
2. Paste your config into `firebase-config.js`.
3. Push this folder to GitHub and enable **GitHub Pages** so it's live 24/7 with no laptop left on.

Until `firebase-config.js` is filled in, the app still works completely offline using browser `localStorage` and manual JSON Export/Import.

## Install on Your Phone
Once hosted over HTTPS:
- **iPhone (Safari):** Tap Share → **Add to Home Screen**.
- **Android (Chrome):** Tap the menu `⋮` → **Install app** / **Add to Home Screen**.

It caches everything via `sw.js` so it keeps working even if signal drops inside the gym.

## Local Preview
You can open `index.html` directly, or run any tiny static server (e.g. `npx serve .` or VS Code Live Server) if you want to test the service worker.
