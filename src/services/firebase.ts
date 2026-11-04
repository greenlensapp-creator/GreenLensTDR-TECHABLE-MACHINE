import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, Auth, browserLocalPersistence, setPersistence } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import defaultFirebaseConfig from '../../firebase-applet-config.json';

// Helper para limpiar valores de variables de entorno
const cleanEnvVar = (val: string | undefined): string => {
  return (val || '').trim().replace(/^['"]|['"]$/g, '');
};

const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : ({} as Record<string, string | undefined>);

const config = {
  apiKey: cleanEnvVar(env.VITE_FIREBASE_API_KEY) || defaultFirebaseConfig.apiKey || '',
  authDomain: cleanEnvVar(env.VITE_FIREBASE_AUTH_DOMAIN) || defaultFirebaseConfig.authDomain || '',
  projectId: cleanEnvVar(env.VITE_FIREBASE_PROJECT_ID) || defaultFirebaseConfig.projectId || '',
  storageBucket: cleanEnvVar(env.VITE_FIREBASE_STORAGE_BUCKET) || defaultFirebaseConfig.storageBucket || '',
  messagingSenderId: cleanEnvVar(env.VITE_FIREBASE_MESSAGING_SENDER_ID) || defaultFirebaseConfig.messagingSenderId || '',
  appId: cleanEnvVar(env.VITE_FIREBASE_APP_ID) || defaultFirebaseConfig.appId || '',
  firestoreDatabaseId: cleanEnvVar(env.VITE_FIREBASE_FIRESTORE_DATABASE_ID) || defaultFirebaseConfig.firestoreDatabaseId || ''
};

let app: FirebaseApp;
try {
  app = getApps().length === 0 ? initializeApp(config) : getApp();
} catch (e) {
  console.warn('[GreenLens Firebase initialization warning]:', e);
  app = getApps().length > 0 ? getApp() : initializeApp(defaultFirebaseConfig);
}

export const auth: Auth = getAuth(app);
// Garantizar persistencia local para mantener la sesión tras recargar
if (typeof window !== 'undefined') {
  setPersistence(auth, browserLocalPersistence).catch((err) => {
    console.warn('[GreenLens Auth] No se pudo fijar persistencia local explícita:', err);
  });
}
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Base de datos de Firestore (usa databaseId si está especificado, de lo contrario base de datos predeterminada)
export const db: Firestore = config.firestoreDatabaseId && config.firestoreDatabaseId !== '(default)'
  ? getFirestore(app, config.firestoreDatabaseId)
  : getFirestore(app);

// Firebase Storage para fotos de perfil
export const storage: FirebaseStorage = getStorage(app);

export default app;


