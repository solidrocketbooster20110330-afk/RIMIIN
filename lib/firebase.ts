import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase web config is public client configuration. Security is enforced by
// Firebase Authentication and Firestore Security Rules, not by hiding this key.
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyB6StnWU5jS1km51SSnVzhLchs8taSrZK0",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "rimiin.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "rimiin",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "rimiin.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "675040619609",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:675040619609:web:86df61da60d815fed2d548",
};

export const firebaseConfigured = Object.values(config).every(
  (value) => typeof value === "string" && value.length > 0
);

const app = firebaseConfigured
  ? getApps().length
    ? getApp()
    : initializeApp(config)
  : null;

export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
