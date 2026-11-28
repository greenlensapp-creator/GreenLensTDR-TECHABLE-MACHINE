import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, Auth, browserLocalPersistence, setPersistence } from 'firebase/auth';
import { getFirestore, Firestore, doc, getDocFromServer } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import defaultFirebaseConfig from '../../firebase-applet-config.json';

const config = {
  apiKey: defaultFirebaseConfig.apiKey || '',
  authDomain: defaultFirebaseConfig.authDomain || '',
  projectId: defaultFirebaseConfig.projectId || '',
  storageBucket: defaultFirebaseConfig.storageBucket || '',
  messagingSenderId: defaultFirebaseConfig.messagingSenderId || '',
  appId: defaultFirebaseConfig.appId || '',
  firestoreDatabaseId: defaultFirebaseConfig.firestoreDatabaseId || ''
};

let app: FirebaseApp;
try {
  app = getApps().length === 0 ? initializeApp(config) : getApp();
} catch (e) {
  console.warn('[GreenLens Firebase initialization warning]:', e);
  app = getApps().length > 0 ? getApp() : initializeApp(defaultFirebaseConfig);
}

export const auth: Auth = getAuth(app);

// Garantizar persistencia local para mantener la sesión tras recargar en cualquier dominio
export const persistenceReady: Promise<void> =
  typeof window !== 'undefined'
    ? setPersistence(auth, browserLocalPersistence).catch((err) => {
        console.warn('[GreenLens Auth] No se pudo fijar persistencia local explícita:', err);
      })
    : Promise.resolve();

export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');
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
