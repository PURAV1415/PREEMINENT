import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence, indexedDBLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Default/Stored configuration
const getSavedFirebaseConfig = () => {
  try {
    const saved = localStorage.getItem("preeminent_firebase_config");
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn("Could not read saved firebase config:", e);
  }

  return {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDemoPreeminentKeyNotReal123456",
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "preeminent-test-series.firebaseapp.com",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "preeminent-test-series",
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "preeminent-test-series.appspot.com",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1029384756",
    appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1029384756:web:abcdef123456"
  };
};

export const currentFirebaseConfig = getSavedFirebaseConfig();

let app = null;
let auth = null;
let db = null;
let storage = null;
export let isFirebaseReady = false;

try {
  if (!getApps().length) {
    app = initializeApp(currentFirebaseConfig);
  } else {
    app = getApp();
  }
  auth = getAuth(app);
  setPersistence(auth, browserLocalPersistence).catch(() =>
    setPersistence(auth, indexedDBLocalPersistence).catch((err) =>
      console.warn("Auth persistence setup notice:", err.message)
    )
  );
  db = getFirestore(app);
  storage = getStorage(app);
  isFirebaseReady = true;
} catch (error) {
  console.warn("Firebase initialization notice:", error.message);
  isFirebaseReady = false;
}

export { app, auth, db, storage };

// Method to update and persist live Firebase credentials from Admin Settings
export const updateFirebaseConfig = (newConfig) => {
  try {
    localStorage.setItem("preeminent_firebase_config", JSON.stringify(newConfig));
    window.location.reload();
  } catch (err) {
    console.error("Failed to save firebase config:", err);
  }
};
