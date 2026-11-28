import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, Auth, browserLocalPersistence, setPersistence } from 'firebase/auth';
import { getFirestore, Firestore, doc, getDocFromServer } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import defaultFirebaseConfig from '../../firebase-applet-config.json';

// Helper para limpiar valores de variables de entorno
const cleanEnvVar = (val: string | undefined): string => {
  return (val || '').trim().replace(/^['"]|['"]$/g, '');
};

const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : ({} as Record<string, string | undefined>);

const envProjectId = cleanEnvVar(env.VITE_FIREBASE_PROJECT_ID);
const allowEnvOverride = Boolean(envProjectId && envProjectId === defaultFirebaseConfig.projectId);

const config = {
  apiKey: (allowEnvOverride && cleanEnvVar(env.VITE_FIREBASE_API_KEY)) || defaultFirebaseConfig.apiKey || '',
  authDomain: (allowEnvOverride && cleanEnvVar(env.VITE_FIREBASE_AUTH_DOMAIN)) || defaultFirebaseConfig.authDomain || '',
  projectId: defaultFirebaseConfig.projectId,
  storageBucket: (allowEnvOverride && cleanEnvVar(env.VITE_FIREBASE_STORAGE_BUCKET)) || defaultFirebaseConfig.storageBucket || '',
  messagingSenderId: (allowEnvOverride && cleanEnvVar(env.VITE_FIREBASE_MESSAGING_SENDER_ID)) || defaultFirebaseConfig.messagingSenderId || '',
  appId: (allowEnvOverride && cleanEnvVar(env.VITE_FIREBASE_APP_ID)) || defaultFirebaseConfig.appId || '',
  firestoreDatabaseId: (allowEnvOverride && cleanEnvVar(env.VITE_FIREBASE_FIRESTORE_DATABASE_ID)) || defaultFirebaseConfig.firestoreDatabaseId || ''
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
export const persistenceReady: Promise<void> =
  typeof window !== 'undefined'
    ? setPersistence(auth, browserLocalPersistence).catch((err) => {
        console.warn('[GreenLens Auth] No se pudo fijar persistencia local explícita:', err);
      })
    : Promise.resolve();

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Base de datos de Firestore (usa databaseId si está especificado, de lo contrario base de datos predeterminada)
export const db: Firestore = config.firestoreDatabaseId && config.firestoreDatabaseId !== '(default)'
  ? getFirestore(app, config.firestoreDatabaseId)
  : getFirestore(app);

// Firebase Storage para fotos de perfil
export const storage: FirebaseStorage = getStorage(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map((provider) => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  if (typeof window === 'undefined') return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

export default app;
