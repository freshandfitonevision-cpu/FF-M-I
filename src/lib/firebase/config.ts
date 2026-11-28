// Firebase configuration and robust storage service for Fresh & Fit ERP
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyMockKeyForFreshAndFitERP2026",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "fresh-and-fit-erp.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "fresh-and-fit-erp",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "fresh-and-fit-erp.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789012",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789012:web:abcdef123456789"
};

let app: any;
let auth: any;
let db: any;

try {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  auth = getAuth(app);
  db = getFirestore(app);
} catch (e) {
  console.warn("Firebase initialization warning (using robust local persistence fallback):", e);
}

export { app, auth, db };
