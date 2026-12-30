# GitHub Pages + Firebase Setup (~5 min)

This keeps **RevoLog** live 24/7 for free with automatic cloud sync between your phone and laptop—no server to run and no laptop to leave on.

## 1. Create a Free Firebase Project
1. Go to [console.firebase.google.com](https://console.firebase.google.com/) and click **Add project**.
2. Name it something like `revolog-hc` (you can disable Google Analytics).
3. Stay on the free **Spark** plan.

## 2. Enable Google Sign-In
1. In the left menu: **Build → Authentication → Get started**.
2. Under **Sign-in method**, click **Google → Enable**, pick your support email, and **Save**.

## 3. Create Firestore Database + Lock It to You
1. In the left menu: **Build → Firestore Database → Create database**.
2. Pick a nearby region (e.g., `australia-southeast1` Sydney) and start in **production mode**.
3. Open the **Rules** tab and paste these rules, then click **Publish**:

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

## 4. Paste Your Web App Config
1. Click the gear icon **Project Settings → Your apps → Web (`</>`)**.
2. Register the app (skip Firebase Hosting since we're using GitHub Pages).
3. Copy the `firebaseConfig` object into [`firebase-config.js`](./firebase-config.js).

> **Is it safe to commit `firebase-config.js` to GitHub?**  
> Yes — Firebase web keys are public identifiers. Your Firestore Security Rules above are what actually protect your data (only your signed-in Google UID can read/write `users/{uid}`).

## 5. Host Free on GitHub Pages
1. Create a GitHub repo and push this folder to `main`.
2. In the repo: **Settings → Pages → Build and deployment → Deploy from branch `main` (root)**.
3. After ~1 minute, GitHub gives you a URL like `https://<your-username>.github.io/<repo-name>/`.
4. **Important:** Go back to Firebase Console → **Authentication → Settings → Authorized domains** and add `<your-username>.github.io` so Google Sign-In works from GitHub Pages.

## 6. Install on Phone
Open your GitHub Pages URL:
- **iPhone (Safari):** Share → **Add to Home Screen**
- **Android (Chrome):** Menu `⋮` → **Install app**

Sign in with the same Google account on phone & laptop and your workouts, PRs, templates, and Revo Hoppers Crossing machine notes sync automatically.
