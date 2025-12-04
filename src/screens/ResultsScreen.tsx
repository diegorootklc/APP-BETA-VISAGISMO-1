import { initializeApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

let auth: Auth | undefined;
let db: Firestore | undefined;

const rawConfig = typeof window !== 'undefined' ? window.__firebase_config : undefined;

if (rawConfig) {
  try {
    const firebaseConfig = JSON.parse(rawConfig);
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (e) {
    console.warn("Invalid Firebase config provided.", e);
  }
} else {
  console.warn("No Firebase config found. App will run in local-only mode.");
}

export { auth, db };
export const appId = typeof window !== 'undefined' && window.__app_id ? window.__app_id : 'default-app-id';