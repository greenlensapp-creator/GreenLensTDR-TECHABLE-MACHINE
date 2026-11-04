/**
 * Servicio de Identificación Botánica de GreenLens
 * Integración nativa con el modelo Google Teachable Machine (10 clases)
 */

import { ClassificationResult, PredictionResult, PlantInfo, LanguageCode, PlantCareInfo } from '../types';
import { getTeachablePlantInfo } from '../config/plantDatabase';
import {
  predictWithTeachableModel,
  createImageElementFromBase64,
  TeachablePrediction
} from './teachableMachineService';

/**
 * Optimiza y redimensiona una imagen en base64 para procesamiento eficiente
 */
export async function optimizeImageForAi(base64Data: string, maxDimension: number = 800): Promise<string> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve(base64Data);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        if (width <= maxDimension && height <= maxDimension && base64Data.length < 200 * 1024) {
          resolve(base64Data);
          return;
        }

        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(base64Data);
          return;
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const optimized = canvas.toDataURL('image/jpeg', 0.85);
        resolve(optimized);
      } catch {
        resolve(base64Data);
      }
    };
    img.onerror = () => resolve(base64Data);
    img.src = base64Data;
  });
}

function normalizePlantCare(rawCare: any, language: LanguageCode): PlantCareInfo {
  const defaultLightTitle = language === 'en' ? 'Light' : language === 'ca' ? 'Llum' : language === 'ar' ? 'الضوء' : 'Iluminación';
  const defaultLightDesc = language === 'en' ? 'Check specific requirements.' : 'Consultar requerimientos específicos.';
  const defaultWateringTitle = language === 'en' ? 'Watering' : language === 'ca' ? 'Reg' : language === 'ar' ? 'الري' : 'Riego';
  const defaultWateringDesc = language === 'en' ? 'Check soil moisture before watering.' : 'Comprobar humedad antes de regar.';
  const defaultTempTitle = language === 'en' ? 'Temperature' : language === 'ca' ? 'Temperatura' : language === 'ar' ? 'درجة الحرارة' : 'Temperatura';
  const defaultTempDesc = language === 'en' ? 'Protect from extreme temperatures.' : 'Proteger de temperaturas extremas.';

  if (!rawCare || typeof rawCare !== 'object') {
    return {
      light: { title: defaultLightTitle, desc: defaultLightDesc },
      watering: { title: defaultWateringTitle, desc: defaultWateringDesc },
      temperature: { title: defaultTempTitle, desc: defaultTempDesc }
    };
  }

  const formatCareItem = (item: any, defaultTitle: string, defaultDesc: string) => {
    if (typeof item === 'string') {
      return { title: defaultTitle, desc: item };
    }
    if (item && typeof item === 'object') {
      const desc = item.desc || item.requirement || item.tips || item.frequency || item.advice || defaultDesc;
      const title = item.title || item.placement || defaultTitle;
      return {
        title: typeof title === 'string' ? title : defaultTitle,
        desc: typeof desc === 'string' ? desc : defaultDesc
      };
    }
    return { title: defaultTitle, desc: defaultDesc };
  };

  return {
    light: formatCareItem(rawCare.light, defaultLightTitle, defaultLightDesc),
    watering: formatCareItem(rawCare.watering, defaultWateringTitle, defaultWateringDesc),
    temperature: formatCareItem(rawCare.temperature, defaultTempTitle, defaultTempDesc)
  };
}

/**
 * Clasifica la imagen tomada por la cámara o seleccionada desde la galería
 * utilizando el modelo oficial de Teachable Machine (TensorFlow.js)
 */
export async function classifyImage(
  source: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement | undefined,
  capturedBase64: string,
  threshold: number = 0.6,
  language: LanguageCode = 'es'
): Promise<ClassificationResult> {
  console.log('[SCAN] Iniciando clasificación real con el modelo Google Teachable Machine');

  if (!capturedBase64) {
    throw new Error('Debes proporcionar una imagen válida para realizar la identificación.');
  }

  // 1. Crear un HTMLImageElement decodificado listo para TensorFlow.js
  let imageElement: HTMLImageElement;
  try {
    imageElement = await createImageElementFromBase64(capturedBase64);
  } catch (err) {
    console.warn('[SCAN] Error creando HTMLImageElement, usando fallback source:', err);
    if (source && (source instanceof HTMLImageElement || source instanceof HTMLCanvasElement)) {
      imageElement = source as any;
    } else {
      throw new Error('No se pudo procesar el formato de imagen recibido.');
    }
  }

  // 2. Inferencia con el modelo de Teachable Machine
  let predictions: TeachablePrediction[] = [];
  try {
    predictions = await predictWithTeachableModel(imageElement);
    console.log('[SCAN] Predicciones obtenidas de Teachable Machine:', predictions);
  } catch (modelErr: any) {
    console.error('[SCAN] Error durante la inferencia de Teachable Machine:', modelErr);
    throw new Error('Error al ejecutar el modelo de clasificación: ' + (modelErr?.message || modelErr));
  }

  if (!predictions || predictions.length === 0) {
    throw new Error('El modelo no devolvió resultados.');
  }

  // 3. Seleccionar la clase con mayor probabilidad (índice 0)
  const topPred = predictions[0];
  const probability = topPred.probability;
  const percentage = topPred.percentage;
  const rawClassName = topPred.className;

  // 4. Evaluar la confianza con el umbral especificado
  const isConfident = probability >= threshold;

  // 5. Mapear todas las 10 probabilidades devueltas por el modelo
  const allPredictions: PredictionResult[] = predictions.map((pred) => ({
    className: pred.className,
    probability: pred.probability,
    percentage: pred.percentage
  }));

  // 6. Consultar la ficha técnica botánica completa de la especie
  const botanicalInfo = getTeachablePlantInfo(rawClassName, language, percentage);

  if (!botanicalInfo) {
    console.warn('[SCAN] No se encontró ficha técnica para la clase:', rawClassName);
  }

  const fallbackName = rawClassName || 'Especie no identificada';
  const finalPlantName = botanicalInfo?.name || fallbackName;

  const plantDetails: PlantInfo = botanicalInfo || {
    id: `scan-${Date.now()}`,
    name: finalPlantName,
    scientificName: 'Especie no determinada',
    category: 'Especie Identificada',
    tags: ['Botánica', 'Colección'],
    family: 'Familia no determinada',
    origin: 'Origen no determinado',
    size: '0,5–1,5 m',
    location: 'Luz adecuada según especie',
    care: normalizePlantCare(null, language),
    description: `Planta identificada como ${finalPlantName} mediante el modelo Teachable Machine.`,
    imageUrl: capturedBase64,
    matchScore: percentage,
    isPlant: true,
    confidencePercentage: percentage,
    isCertain: isConfident,
    possibleAlternatives: predictions.slice(1, 4).map((p) => p.className)
  };

  plantDetails.imageUrl = capturedBase64;
  plantDetails.confidencePercentage = percentage;
  plantDetails.matchScore = percentage;
  plantDetails.isCertain = isConfident;

  const topPredictionResult: PredictionResult = {
    className: finalPlantName,
    probability,
    percentage
  };

  console.log('[SCAN] Clasificación final completada:', {
    topClass: finalPlantName,
    rawClass: rawClassName,
    probability,
    percentage,
    isConfident
  });

  return {
    topPrediction: topPredictionResult,
    allPredictions,
    isConfident,
    threshold,
    capturedImage: capturedBase64,
    timestamp: new Date().toISOString(),
    details: plantDetails
  };
}

/**
 * Función wrapper para compatibilidad de firma con identifyPlantWithAi
 */
export async function identifyPlantWithAi(
  capturedBase64: string,
  threshold: number = 0.6,
  language: LanguageCode = 'es'
): Promise<ClassificationResult> {
  return await classifyImage(undefined, capturedBase64, threshold, language);
}
