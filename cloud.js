/* RevoLog — Firebase Auth (Google) + Firestore Sync Adapter
 * Gracefully stays in local-only mode if firebase-config.js isn't configured yet.
 * Data schema:
 *   users/{uid}/workouts/{workoutId}   -> finished workout sessions
 *   users/{uid}/templates/{templateId} -> saved workout templates
 *   users/{uid}/settings/gym           -> { equipment: [...] }
 *   users/{uid}/settings/state         -> { gen, activeWorkout, updatedAt }
 */
(function () {
  'use strict';

  const cfg = window.FIREBASE_CONFIG || {};
  const isConfigured = Boolean(
    cfg.apiKey &&
    cfg.projectId &&
    !String(cfg.apiKey).startsWith('PASTE_') &&
    !String(cfg.projectId).startsWith('PASTE_')
  );

  let auth = null;
  let db = null;
  let currentUser = null;
  let lastSyncedAt = null;
  let syncStatus = isConfigured ? 'signed-out' : 'unconfigured'; // unconfigured | signed-out | syncing | synced | error
  let syncError = '';
  let onStatusChange = () => {};

  function emit() {
    try { onStatusChange(getStatus()); } catch {}
  }

  function getStatus() {
    return {
      configured: isConfigured,
      status: syncStatus,
      error: syncError,
      lastSyncedAt,
      user: currentUser
        ? { uid: currentUser.uid, name: currentUser.displayName || currentUser.email, email: currentUser.email, photo: currentUser.photoURL }
        : null,
    };
  }

  function init(callbacks = {}) {
    if (callbacks.onStatusChange) onStatusChange = callbacks.onStatusChange;

    if (!isConfigured || !window.firebase) {
      syncStatus = 'unconfigured';
      emit();
      return;
    }

    try {
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      auth = firebase.auth();
      db = firebase.firestore();

      // Enable IndexedDB offline persistence for spotty gym reception
      db.enablePersistence({ synchronizeTabs: true }).catch(() => {});

      // Surface any error left behind by signInWithRedirect on mobile
      auth.getRedirectResult().catch((err) => {
        if (err && err.code) {
          syncStatus = 'error';
          syncError = formatAuthError(err);
          emit();
        }
      });

      auth.onAuthStateChanged(async (user) => {
        currentUser = user;
        if (user) {
          syncStatus = 'syncing';
          syncError = '';
          emit();
          if (callbacks.onSignIn) await callbacks.onSignIn(user);
        } else {
          syncStatus = 'signed-out';
          syncError = '';
          lastSyncedAt = null;
          emit();
        }
      });
    } catch (err) {
      syncStatus = 'error';
      syncError = err.message || 'Firebase init failed';
      emit();
    }
  }

  function formatAuthError(err) {
    const code = (err && err.code) || '';
    if (code === 'auth/unauthorized-domain') {
      return `Domain "${location.hostname || 'this origin'}" is not authorized. Add it in Firebase Console → Authentication → Settings → Authorized domains.`;
    }
    if (code === 'auth/operation-not-allowed') {
      return 'Google Sign-In is disabled. Enable it in Firebase Console → Authentication → Sign-in method → Google.';
    }
    if (code === 'auth/operation-not-supported-in-this-environment') {
      return 'Open the hosted HTTPS link (https://colossus08.github.io/RevoLog/) or localhost — Google Sign-In does not work from file://.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Sign-in popup was closed before finishing.';
    }
    return (err && err.message) || 'Sign-in failed';
  }

  async function signIn() {
    if (!auth) throw new Error('Firebase is not configured yet.');
    const provider = new firebase.auth.GoogleAuthProvider();
    syncStatus = 'syncing';
    syncError = '';
    emit();
    try {
      await auth.signInWithPopup(provider);
    } catch (err) {
      // Fallback for mobile browsers that block popups (only on http/https)
      if (err && err.code === 'auth/popup-blocked' && location.protocol.startsWith('http')) {
        await auth.signInWithRedirect(provider);
        return;
      }
      const msg = formatAuthError(err);
      syncStatus = 'error';
      syncError = msg;
      emit();
      throw new Error(msg);
    }
  }

  async function signOut() {
    if (auth) await auth.signOut();
  }

  function userRef() {
    if (!db || !currentUser) return null;
    return db.collection('users').doc(currentUser.uid);
  }

  async function pullAll() {
    const u = userRef();
    if (!u) return null;
    syncStatus = 'syncing';
    syncError = '';
    emit();

    try {
      const [workoutsSnap, templatesSnap, gymDoc, stateDoc] = await Promise.all([
        u.collection('workouts').orderBy('date', 'desc').get(),
        u.collection('templates').get(),
        u.collection('settings').doc('gym').get(),
        u.collection('settings').doc('state').get(),
      ]);

      const workouts = workoutsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const templates = templatesSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const gym = gymDoc.exists ? gymDoc.data() : null;
      const appState = stateDoc.exists ? stateDoc.data() : null;

      syncStatus = 'synced';
      lastSyncedAt = new Date().toISOString();
      emit();
      return { workouts, templates, gym, appState };
    } catch (err) {
      syncStatus = 'error';
      syncError = err.message || 'Sync failed';
      emit();
      throw err;
    }
  }

  async function saveWorkout(workout) {
    const u = userRef();
    if (!u || !workout || !workout.id) return;
    try {
      syncStatus = 'syncing'; emit();
      await u.collection('workouts').doc(workout.id).set(workout);
      syncStatus = 'synced'; lastSyncedAt = new Date().toISOString(); emit();
    } catch (err) {
      syncStatus = 'error'; syncError = err.message || 'Could not save workout'; emit();
    }
  }

  async function deleteWorkout(workoutId) {
    const u = userRef();
    if (!u || !workoutId) return;
    try {
      await u.collection('workouts').doc(workoutId).delete();
      lastSyncedAt = new Date().toISOString(); emit();
    } catch (err) {
      syncStatus = 'error'; syncError = err.message || 'Could not delete workout'; emit();
    }
  }

  async function saveTemplate(template) {
    const u = userRef();
    if (!u || !template || !template.id) return;
    try {
      await u.collection('templates').doc(template.id).set(template);
      lastSyncedAt = new Date().toISOString(); emit();
    } catch (err) {
      syncStatus = 'error'; syncError = err.message || 'Could not save template'; emit();
    }
  }

  async function saveGym(equipment) {
    const u = userRef();
    if (!u) return;
    try {
      await u.collection('settings').doc('gym').set({
        equipment,
        updatedAt: new Date().toISOString(),
      });
      syncStatus = 'synced'; lastSyncedAt = new Date().toISOString(); emit();
    } catch (err) {
      syncStatus = 'error'; syncError = err.message || 'Could not sync gym settings'; emit();
    }
  }

  async function savePrefs({ gen, activeWorkout }) {
    const u = userRef();
    if (!u) return;
    try {
      await u.collection('settings').doc('state').set({
        gen,
        activeWorkout: activeWorkout || null,
        updatedAt: new Date().toISOString(),
      });
      lastSyncedAt = new Date().toISOString(); emit();
    } catch (err) {
      // Non-blocking background save
    }
  }

  async function pushAll(localState) {
    const u = userRef();
    if (!u) return;
    syncStatus = 'syncing';
    syncError = '';
    emit();
    try {
      const batch = db.batch();
      (localState.history || []).forEach((w) => {
        if (w && w.id) batch.set(u.collection('workouts').doc(w.id), w);
      });
      (localState.templates || []).forEach((t) => {
        if (t && t.id) batch.set(u.collection('templates').doc(t.id), t);
      });
      batch.set(u.collection('settings').doc('gym'), {
        equipment: localState.equipment || [],
        updatedAt: new Date().toISOString(),
      });
      batch.set(u.collection('settings').doc('state'), {
        gen: localState.gen || {},
        activeWorkout: localState.activeWorkout || null,
        updatedAt: new Date().toISOString(),
      });
      await batch.commit();
      syncStatus = 'synced';
      lastSyncedAt = new Date().toISOString();
      emit();
    } catch (err) {
      syncStatus = 'error';
      syncError = err.message || 'Push failed';
      emit();
      throw err;
    }
  }

  window.RevoCloud = {
    init,
    getStatus,
    signIn,
    signOut,
    pullAll,
    pushAll,
    saveWorkout,
    deleteWorkout,
    saveTemplate,
    saveGym,
    savePrefs,
  };
})();
