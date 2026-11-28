/**
 * =========================================================================
 * 🌿 GREENLENS - SERVICIO OFICIAL DE TEACHABLE MACHINE (Google)
 * =========================================================================
 *
 * Integra el modelo entrenado en Google Teachable Machine con 10 clases botánicas:
 *
 * 1. GIRASOL
 * 2. CACTUS
 * 3. ALFÀBREGA (Albahaca)
 * 4. HERBA-SANA (Hierbabuena)
 * 5. MARGARIDA (Margarita)
 * 6. LLIMONER (Limonero)
 * 7. ESPÍGOL (Lavanda)
 * 8. POTUS (Poto)
 * 9. GERANÍ (Geranio)
 * 10. ALOE VERA
 */

const APP_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) ? import.meta.env.BASE_URL : '/';
export const OFFICIAL_TEACHABLE_MODEL_URL = 'https://teachablemachine.withgoogle.com/models/34Fp_DaOc/';
export const LOCAL_TEACHABLE_MODEL_URL = `${APP_BASE_URL.endsWith('/') ? APP_BASE_URL : `${APP_BASE_URL}/`}my_model/`;

export const TEACHABLE_MACHINE_CLASSES = [
  'GIRASOL',
  'CACTUS',
  'ALFÀBREGA',
  'HERBA-SANA',
  'MARGARIDA',
  'LLIMONER',
  'ESPÍGOL',
  'POTUS',
  'GERANÍ',
  'ALOE VERA'
] as const;

export type TeachableMachineClass = typeof TEACHABLE_MACHINE_CLASSES[number];

export interface TeachablePrediction {
  className: string;
  probability: number;
  percentage: number;
}

export interface TeachableModelMetadata {
  modelName?: string;
  labels: string[];
  imageSize?: number;
}

export interface TeachableMachineState {
  isLoaded: boolean;
  isLoading: boolean;
  error: string | null;
  modelUrl: string | null;
  totalClasses: number;
}

// Declaración global para la librería window.tmImage inyectada por CDN o bundle
declare global {
  interface Window {
    tf?: any;
    tmImage?: {
      load: (modelUrl: string, metadataUrl: string) => Promise<any>;
      Webcam: any;
    };
  }
}

let loadedModel: any = null;
let activeModelUrl: string | null = null;

/**
 * Obtiene la URL configurada para el modelo de Teachable Machine.
 * Prioridad:
 * 1. Variable de entorno VITE_TEACHABLE_MACHINE_MODEL_URL
 * 2. localStorage ('greenlens_teachable_model_url')
 * 3. URL oficial en la nube de Teachable Machine
 */
export function getTeachableMachineModelUrl(): string {
  const envUrl = (
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_TEACHABLE_MACHINE_MODEL_URL) ||
    ''
  ).trim();

  if (envUrl) {
    return envUrl.endsWith('/') ? envUrl : `${envUrl}/`;
  }

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const stored = (localStorage.getItem('greenlens_teachable_model_url') || '').trim();
      if (stored) {
        return stored.endsWith('/') ? stored : `${stored}/`;
      }
    } catch {}
  }

  return OFFICIAL_TEACHABLE_MODEL_URL;
}

/**
 * Guarda una URL personalizada para el modelo en localStorage.
 */
export function setCustomTeachableModelUrl(url: string): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const clean = (url || '').trim();
      if (clean) {
        localStorage.setItem('greenlens_teachable_model_url', clean);
      } else {
        localStorage.removeItem('greenlens_teachable_model_url');
      }
    } catch {}
  }
}

/**
 * Carga dinámicamente las bibliotecas oficiales de Google Teachable Machine
 * (@tensorflow/tfjs y @teachablemachine/image) si no están presentes en window.
 */
export async function loadTeachableMachineScripts(): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  // Si ya están en el entorno global
  if (window.tmImage && window.tf) {
    return true;
  }

  const loadScript = (src: string, id: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      const existing = document.getElementById(id);
      if (existing) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.id = id;
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`No se pudo cargar el script: ${src}`));
      document.head.appendChild(script);
    });
  };

  try {
    // 1. Cargar TensorFlow.js
    if (!window.tf) {
      await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@latest/dist/tf.min.js', 'tfjs-lib');
    }

    // 2. Cargar Teachable Machine Image Library
    if (!window.tmImage) {
      await loadScript(
        'https://cdn.jsdelivr.net/npm/@teachablemachine/image@latest/dist/teachablemachine-image.min.js',
        'teachablemachine-image-lib'
      );
    }

    return Boolean(window.tmImage);
  } catch (error) {
    console.warn('[TeachableMachine] Aviso cargando bibliotecas de Teachable Machine:', error);
    return false;
  }
}

/**
 * Inicializa y almacena en caché el modelo de Teachable Machine.
 * Carga `model.json` y `metadata.json` desde la URL oficial o el fallback local.
 */
export async function initTeachableModel(customUrl?: string): Promise<any> {
  const scriptsReady = await loadTeachableMachineScripts();
  if (!scriptsReady || !window.tmImage) {
    throw new Error('La biblioteca @teachablemachine/image de Google no se pudo cargar.');
  }

  const primaryUrl = customUrl || getTeachableMachineModelUrl();
  const normalizedPrimary = primaryUrl.endsWith('/') ? primaryUrl : `${primaryUrl}/`;

  if (loadedModel && activeModelUrl) {
    return loadedModel;
  }

  const tryLoadFromUrl = async (baseUrl: string) => {
    const modelURL = baseUrl + 'model.json';
    const metadataURL = baseUrl + 'metadata.json';
    console.log('[TeachableMachine] Intentando cargar modelo desde:', { modelURL, metadataURL });
    const model = await window.tmImage!.load(modelURL, metadataURL);
    return { model, url: baseUrl };
  };

  try {
    const { model, url } = await tryLoadFromUrl(normalizedPrimary);
    loadedModel = model;
    activeModelUrl = url;
    console.log('[TeachableMachine] Modelo cargado con éxito desde URL principal:', url);
    return loadedModel;
  } catch (primaryErr) {
    console.warn('[TeachableMachine] Error al cargar URL principal, reintentando con fallback local:', primaryErr);
    if (normalizedPrimary !== LOCAL_TEACHABLE_MODEL_URL) {
      try {
        const { model, url } = await tryLoadFromUrl(LOCAL_TEACHABLE_MODEL_URL);
        loadedModel = model;
        activeModelUrl = url;
        console.log('[TeachableMachine] Modelo cargado con éxito desde fallback local:', url);
        return loadedModel;
      } catch (fallbackErr) {
        console.error('[TeachableMachine] Falló la carga tanto de la URL principal como del fallback local:', fallbackErr);
        throw fallbackErr;
      }
    } else {
      throw primaryErr;
    }
  }
}

/**
 * Crea un HTMLImageElement completamente decodificado a partir de un string Base64.
 */
export function createImageElementFromBase64(base64Data: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Entorno no compatible con DOM'));
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = base64Data;
  });
}

/**
 * Ejecuta una predicción con el modelo oficial de Teachable Machine.
 * Devuelve las 10 predicciones ordenadas de mayor a menor probabilidad.
 */
export async function predictWithTeachableModel(
  imageSource: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement,
  modelInstance?: any
): Promise<TeachablePrediction[]> {
  const model = modelInstance || loadedModel || (await initTeachableModel());
  if (!model || typeof model.predict !== 'function') {
    throw new Error('El modelo de Teachable Machine no está inicializado.');
  }

  // Llamada al método oficial de la librería @teachablemachine/image
  const rawPredictions: Array<{ className: string; probability: number }> = await model.predict(imageSource);

  if (!rawPredictions || !Array.isArray(rawPredictions) || rawPredictions.length === 0) {
    throw new Error('El modelo de Teachable Machine no ha devuelto ninguna predicción.');
  }

  const formatted: TeachablePrediction[] = rawPredictions.map((pred) => {
    const prob = typeof pred.probability === 'number' ? pred.probability : 0;
    return {
      className: pred.className || 'Desconocido',
      probability: Math.round(prob * 1000) / 1000,
      percentage: Math.round(prob * 100)
    };
  });

  // Ordenar descendentemente por probabilidad para situar la clase ganadora en el índice 0
  return formatted.sort((a, b) => b.probability - a.probability);
}

/**
 * Comprueba si el modelo está activo en memoria.
 */
export function isTeachableModelLoaded(): boolean {
  return Boolean(loadedModel);
}

/**
 * Libera la instancia del modelo.
 */
export function disposeTeachableModel(): void {
  loadedModel = null;
  activeModelUrl = null;
}
