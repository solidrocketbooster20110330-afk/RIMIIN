import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Public Firebase web-app configuration. Access control is enforced by
// Firebase Authentication and Firestore Security Rules.
const config = {
  apiKey: "AIzaSyAZqV4bKjaozkLVWLzhyo7RaJ4Tp_vhe10",
  authDomain: "rimiin-447ff.firebaseapp.com",
  projectId: "rimiin-447ff",
  storageBucket: "rimiin-447ff.firebasestorage.app",
  messagingSenderId: "561117262234",
  appId: "1:561117262234:web:20f3c10ad852f7f0db4a23",
};

const app = getApps().length ? getApp() : initializeApp(config);

export const firebaseConfigured = true;
export const auth = getAuth(app);
export const db = getFirestore(app);
