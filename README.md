# GymLog — Workout Companion

An offline-first workout planner, logger, and exercise companion built for any commercial gym floor (metric **kg**).  
Hosted as a static site on **GitHub Pages** with optional **Firebase (Google Sign-In + Firestore)** cloud sync — no server to run and no laptop to leave on.

- **Live URL:** `https://colossus08.github.io/RevoLog/`

---

## Features & Tabs

### 1. Train (`01 / 04`)
- **Quick-Start Templates:** Switch between **Push A**, **Pull A**, and **Legs A** (with dynamic wireframe equipment blueprints) and tap **Start Session →**.
- **Active Workout Logger:**
  - Pre-fills your previous session's `kg × reps` inline for each set.
  - Shows **progressive overload hints** based on your last top set.
  - Tap the **set number** to toggle warm-up (`W`).
  - Tap **✓** to mark a set done and automatically launch the floating **Rest Timer** (`-15s`, `+15s`, `Pause/Resume`, close).
  - **⇄ Swap:** Machine taken? Instantly swap to a biomechanically similar machine/free-weight exercise with your last logged working weight pre-filled.
  - **+ Add Exercise / + Set / − Set:** Adjust the workout on the fly.
  - **Finish ✓:** Saves the session locally and syncs it to Firebase (if signed in).

### 2. Generate (`02 / 04 · Generate`)
- Pick a **Split** (`Push`, `Pull`, `Legs`, `Upper`, `Lower`, `Full Body`), **Goal** (`Hypertrophy`, `Strength`, `Cut / Tone`), and **Time Available** (`30 / 45 / 60 min`).
- **Busy gym mode:** Favors dumbbells, cables, and pin-loaded machines.
- **Add Turf Finisher:** Appends sled pushes, battle ropes, or incline treadmill walks.
- Exercises are automatically **ordered by floor zone** so you don't walk back and forth across the gym.
- Tap **↻ Shuffle** to regenerate, **Start Session →** to begin immediately, or **Save Template** to keep it.

### 3. My Gym (`03 / 04 · Floor`)
- Pre-loaded with standard gym equipment grouped by **target muscle group** (`Chest`, `Shoulders`, `Back`, `Arms`, `Legs`, `Core`, `Cardio & Recovery`) with inline 3D wireframe renders.
- Tap **`+ Machine`** to add custom stations — including an optional **machine photo** (auto-compressed client-side for offline & Firebase sync).
- Toggle machines **off** if anything is missing or out of order so the generator skips it.
- Tap **`+ Machine`** to add new stations you spot on the floor.
- Save personal **seat height, pin settings, or floor-location notes** inline under each machine — they appear directly inside your active workout logger.

### 4. History & Cloud Sync (`04 / 04 · History`)
- Live totals for **Sessions**, **Total Load** (`kg` / `t`), and **Tracked PRs**.
- **Personal Bests (Est. 1RM)** tiles for your strongest lifts.
- **Cloud Sync · Firebase:** Sign in with Google to sync workouts, templates, PRs, and machine notes automatically between your phone and laptop.
- **Manual Backup (JSON):** Export a full JSON snapshot anytime, import it on another device, or reset local data.

### Plate Calculator (`● Plates`)
- Always accessible from the top-right HUD bar.
- Calculates exact metric plates per side for a **20 kg** bar, **15 kg** bar, or **No bar** (plate-loaded machines).

---

## Install On Your Phone (PWA)
Once opened over HTTPS (`https://colossus08.github.io/RevoLog/`):
- **iPhone (Safari):** Tap **Share** → **Add to Home Screen**.
- **Android (Chrome):** Tap the menu **`⋮`** → **Install app** / **Add to Home Screen**.

All app files are cached by `sw.js` so logging continues to work even if phone signal drops inside the gym.

---

## How Cloud Sync Works (Firebase)
No server is needed. When signed in with Google, the app stores only **your personal data** in Firestore under `users/{your-uid}/`:

| Path | Stored Data |
| --- | --- |
| `users/{uid}/workouts/{id}` | Completed workouts (`name`, `date`, `durationMin`, sets) |
| `users/{uid}/templates/{id}` | Saved workout templates |
| `users/{uid}/settings/gym` | Machine toggles, custom machines, and seat/pin notes |
| `users/{uid}/settings/state` | Generator preferences and active workout snapshot |

The default exercise catalog and UI stay bundled in `data.js` so the app stays fast and well inside Firebase's free Spark plan limits.

### Recommended Firestore Security Rules
In **Firebase Console → Firestore Database → Rules**, publish:
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## Troubleshooting: "Can't Sign In"
Check these 4 things if **Sign in with Google** fails:
1. **Authorized domains:** In **Firebase Console → Authentication → Settings → Authorized domains**, make sure **`colossus08.github.io`** is listed (and `localhost` if testing locally).
2. **Google provider enabled:** In **Firebase Console → Authentication → Sign-in method**, make sure **Google** is toggled **Enabled** and saved with a support email.
3. **Don't open `index.html` directly (`file://`):** Google Sign-In only works over `https://` or `http://localhost`. Use `https://colossus08.github.io/RevoLog/` (or run a tiny local server like `npx serve .`).
4. **Hard refresh after updates:** Press `Ctrl+Shift+R` on laptop (or clear site data once on phone) if an older service worker cache is still showing.

---

## Local Development
No build step or `npm install` required.
- Edit `data.js` to change default exercises, splits, or swap lists.
- Edit `firebase-config.js` to point to a different Firebase project.
- Preview locally with `npx serve .` or VS Code Live Server.
- Remember to bump `CACHE_NAME` in `sw.js` after editing files so installed PWAs pick up the latest version.
