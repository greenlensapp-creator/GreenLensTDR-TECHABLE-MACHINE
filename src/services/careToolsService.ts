import {
  WateringCalcRequest,
  WateringCalcResponse,
  ConditionsRequest,
  ConditionsResponse,
  CareGuideRequest,
  CareGuideResponse,
  PlantHealthRequest,
  PlantHealthResponse,
  LightMeterRequest,
  LightMeterResponse,
  LanguageCode
} from '../types';
import { postToApi } from './apiClient';
import {
  createImageElementFromBase64,
  predictWithTeachableModel
} from './teachableMachineService';
import {
  matchTeachableSpeciesKey,
  getSpeciesCareToolsData
} from '../config/plantDatabase';

const UNRECOGNIZED_PLANT_MESSAGES: Record<LanguageCode, string> = {
  es: 'No se ha reconocido la especie dentro de las 10 plantas compatibles de GreenLens (Girasol, Cactus, Albahaca, Hierbabuena, Margarita, Limonero, Lavanda, Poto, Geranio y Aloe vera).',
  ca: 'No s\'ha reconegut l\'espècie dins de les 10 plantes compatibles de GreenLens (Gira-sol, Cactus, Alfàbrega, Herba-sana, Margarida, Llimoner, Espígol, Potus, Gerani i Àloe vera).',
  en: 'Species not recognized among the 10 supported GreenLens plants (Sunflower, Cactus, Basil, Spearmint, Daisy, Lemon tree, Lavender, Pothos, Geranium, and Aloe vera).',
  ar: 'لم يتم التعرف على النوع ضمن النباتات العشرة المدعومة في GreenLens (دوار الشمس، الصبار، الريحان، النعناع، الأقحوان، شجرة الليمون، الخزامى، البوتس، إبرة الراعي، الألوفيرا).'
};

const UNDER_DEVELOPMENT_MESSAGES: Record<LanguageCode, string> = {
  es: 'Esta sección está actualmente en desarrollo.',
  ca: 'Aquesta secció està actualment en desenvolupament.',
  en: 'This section is currently under development.',
  ar: 'هذا القسم قيد التطوير حاليًا.'
};

/**
 * Si el usuario sube una fotografía sin escribir el nombre de la planta,
 * ejecuta el modelo oficial de Google Teachable Machine en el cliente para
 * identificar la especie exacta antes de consultar los datos de cuidados.
 */
async function resolvePlantName(
  plantName?: string,
  imageBase64?: string
): Promise<string | undefined> {
  const cleanName = plantName?.trim();
  if (cleanName) {
    return cleanName;
  }

  if (imageBase64) {
    try {
      const img = await createImageElementFromBase64(imageBase64);
      const predictions = await predictWithTeachableModel(img);
      if (predictions && predictions.length > 0 && predictions[0].className) {
        return predictions[0].className;
      }
    } catch (err) {
      console.warn('[CareToolsService] No se pudo clasificar la imagen localmente con Teachable Machine:', err);
    }
  }

  return undefined;
}

function buildLocalUnrecognized(language: LanguageCode, name?: string) {
  const msg = UNRECOGNIZED_PLANT_MESSAGES[language] || UNRECOGNIZED_PLANT_MESSAGES.es;
  return {
    isPlant: false,
    plantName: name || '',
    recommendation: msg,
    summary: msg,
    watering: { tips: msg },
    commonMistakes: [msg],
    commonIssues: [msg]
  };
}

/**
 * 1. Calcula recomendación de riego
 */
export async function calculateWateringCare(
  params: WateringCalcRequest,
  language: LanguageCode = 'es'
): Promise<WateringCalcResponse> {
  const resolvedName = await resolvePlantName(params.plantName, params.imageBase64);

  if (resolvedName && !matchTeachableSpeciesKey(resolvedName)) {
    return buildLocalUnrecognized(language, resolvedName) as unknown as WateringCalcResponse;
  }

  const localData = getSpeciesCareToolsData(resolvedName || 'girasol', language);

  try {
    return await postToApi<WateringCalcResponse>('care-tools/watering', {
      ...params,
      plantName: resolvedName || params.plantName,
      language
    });
  } catch (err) {
    if (localData) {
      return {
        isPlant: true,
        plantName: localData.plantName,
        wateringFrequency: localData.wateringCalc.wateringFrequency,
        wateringAmount: localData.wateringCalc.wateringAmount,
        recommendation: localData.wateringCalc.recommendation,
        frequency: localData.wateringCalc.wateringFrequency,
        amount: localData.wateringCalc.wateringAmount,
        recommendations: [localData.wateringCalc.recommendation]
      };
    }
    throw err;
  }
}

/**
 * 2. Analiza condiciones ideales del entorno
 */
export async function analyzeIdealConditions(
  params: ConditionsRequest,
  language: LanguageCode = 'es'
): Promise<ConditionsResponse> {
  const resolvedName = await resolvePlantName(params.plantName, params.imageBase64);

  if (resolvedName && !matchTeachableSpeciesKey(resolvedName)) {
    return buildLocalUnrecognized(language, resolvedName) as unknown as ConditionsResponse;
  }

  const localData = getSpeciesCareToolsData(resolvedName || 'girasol', language);

  try {
    return await postToApi<ConditionsResponse>('care-tools/conditions', {
      ...params,
      plantName: resolvedName || params.plantName,
      language
    });
  } catch (err) {
    if (localData) {
      return {
        isPlant: true,
        plantName: localData.plantName,
        temperature: localData.idealConditions.temperature,
        humidity: localData.idealConditions.humidity,
        light: localData.idealConditions.light,
        soil: localData.idealConditions.soil,
        watering: localData.idealConditions.watering,
        summary: localData.idealConditions.summary,
        rating: 'Adecuado',
        ratingScore: 'green',
        recommendations: [localData.idealConditions.summary]
      };
    }
    throw err;
  }
}

/**
 * 3. Obtiene guía de cuidados de una planta (por foto o nombre)
 */
export async function fetchCareGuide(
  params: CareGuideRequest | string,
  language: LanguageCode = 'es'
): Promise<CareGuideResponse> {
  const rawPayload: CareGuideRequest =
    typeof params === 'string' ? { plantName: params.trim() } : params;

  const resolvedName = await resolvePlantName(rawPayload.plantName, rawPayload.imageBase64);

  if (resolvedName && !matchTeachableSpeciesKey(resolvedName)) {
    return buildLocalUnrecognized(language, resolvedName) as unknown as CareGuideResponse;
  }

  const localData = getSpeciesCareToolsData(resolvedName || 'girasol', language);

  try {
    const res = await postToApi<CareGuideResponse>('care-tools/guide', {
      ...rawPayload,
      plantName: resolvedName || rawPayload.plantName,
      language
    });
    if (res && !res.name && res.plantName) {
      res.name = res.plantName;
    }
    return res;
  } catch (err) {
    if (localData) {
      return {
        isPlant: true,
        name: localData.plantName,
        plantName: localData.plantName,
        scientificName: localData.scientificName,
        description: localData.description,
        light: localData.careGuide.light,
        watering: localData.careGuide.watering,
        temperature: localData.careGuide.temperature,
        humidity: localData.careGuide.humidity,
        soil: localData.careGuide.soil,
        fertilizer: localData.careGuide.fertilizer,
        pruning: localData.careGuide.pruning,
        seasonalAdvice: localData.careGuide.seasonalAdvice,
        commonIssues: localData.careGuide.commonIssues,
        precautions: localData.careGuide.precautions
      };
    }
    throw err;
  }
}

/**
 * 4. Problemas de plantas — sección actualmente en desarrollo
 */
export async function analyzePlantHealth(
  params: PlantHealthRequest,
  language: LanguageCode = 'es'
): Promise<PlantHealthResponse> {
  const devMsg = UNDER_DEVELOPMENT_MESSAGES[language] || UNDER_DEVELOPMENT_MESSAGES.es;
  return {
    isPlant: true,
    plantName: params.plantName || '',
    problem: devMsg,
    possibleCauses: '',
    solutions: '',
    severity: 'Baja',
    recommendation: devMsg,
    healthStatus: 'unknown',
    overallAdvice: devMsg,
    recommendations: [devMsg]
  };
}

/**
 * 5. Evaluación de nivel de luz ambiental
 */
export async function evaluateLightLevel(
  params: LightMeterRequest,
  language: LanguageCode = 'es'
): Promise<LightMeterResponse> {
  const resolvedName = await resolvePlantName(params.plantName, params.imageBase64);

  if (resolvedName && !matchTeachableSpeciesKey(resolvedName)) {
    return buildLocalUnrecognized(language, resolvedName) as unknown as LightMeterResponse;
  }

  const localData = getSpeciesCareToolsData(resolvedName || 'girasol', language);

  try {
    return await postToApi<LightMeterResponse>('care-tools/light', {
      ...params,
      plantName: resolvedName || params.plantName,
      language
    });
  } catch (err) {
    if (localData) {
      return {
        isPlant: true,
        plantName: localData.plantName,
        hoursOfLight: localData.lightMeter.hoursOfLight,
        exposureType: localData.lightMeter.exposureType,
        adequateIntensity: localData.lightMeter.adequateIntensity,
        recommendation: localData.lightMeter.recommendation,
        detectedLevel: 'Adecuada',
        recommendations: [localData.lightMeter.recommendation]
      };
    }
    throw err;
  }
}
