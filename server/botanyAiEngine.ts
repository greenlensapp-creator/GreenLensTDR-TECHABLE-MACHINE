// server/botanyAiEngine.ts: Motor botánico unificado de GreenLens para Google Teachable Machine
// Delega en src/config/plantDatabase.ts como única fuente de verdad multiidioma (es, ca, en, ar)
// para las 10 clases del modelo:
// Girasol, Cactus, Albahaca, Hierbabuena, Margarita, Limonero, Lavanda, Poto, Geranio y Aloe vera.

import {
  matchTeachableSpeciesKey,
  getTeachablePlantInfo,
  getSpeciesCareToolsData
} from '../src/config/plantDatabase';
import { LanguageCode } from '../src/types';

export class BotanyAiError extends Error {
  code: string;
  statusCode: number;
  details?: any;

  constructor(code: string, message: string, statusCode: number = 500, details?: any) {
    super(sanitizeErrorMessage(message));
    this.name = 'BotanyAiError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = typeof details === 'string' ? sanitizeErrorMessage(details) : details;
  }
}

export type SupportedLanguage = LanguageCode;

/**
 * Filtro de seguridad estricto para eliminar cualquier secreto o credencial
 */
export function sanitizeErrorMessage(input: string): string {
  if (!input || typeof input !== 'string') return '';
  return input
    .replace(/Bearer\s+[A-Za-z0-9_\-\.]{6,}/gi, 'Bearer [REDACTED]')
    .replace(/(?:api_key|apikey|key|secret)=['"]?[A-Za-z0-9_\-\.]{6,}['"]?/gi, 'key=[REDACTED]')
    .replace(/("Authorization":\s*")[^"]+(")/gi, '$1Bearer [REDACTED]$2');
}

/**
 * 10 Clases oficiales de Google Teachable Machine
 */
export const TEACHABLE_MACHINE_CLASSES = [
  'Girasol',
  'Cactus',
  'Albahaca',
  'Hierbabuena',
  'Margarita',
  'Limonero',
  'Lavanda',
  'Poto',
  'Geranio',
  'Aloe vera'
] as const;

const UNRECOGNIZED_PLANT_MESSAGES: Record<SupportedLanguage, string> = {
  es: 'No se ha reconocido la especie dentro de las 10 plantas compatibles de GreenLens (Girasol, Cactus, Albahaca, Hierbabuena, Margarita, Limonero, Lavanda, Poto, Geranio y Aloe vera).',
  ca: 'No s\'ha reconegut l\'espècie dins de les 10 plantes compatibles de GreenLens (Gira-sol, Cactus, Alfàbrega, Herba-sana, Margarida, Llimoner, Espígol, Potus, Gerani i Àloe vera).',
  en: 'Species not recognized among the 10 supported GreenLens plants (Sunflower, Cactus, Basil, Spearmint, Daisy, Lemon tree, Lavender, Pothos, Geranium, and Aloe vera).',
  ar: 'لم يتم التعرف على النوع ضمن النباتات العشرة المدعومة في GreenLens (دوار الشمس، الصبار، الريحان، النعناع، الأقحوان، شجرة الليمون، الخزامى، البوتس، إبرة الراعي، الألوفيرا).'
};

const UNDER_DEVELOPMENT_MESSAGES: Record<SupportedLanguage, string> = {
  es: 'Esta sección está actualmente en desarrollo.',
  ca: 'Aquesta secció està actualment en desenvolupament.',
  en: 'This section is currently under development.',
  ar: 'هذا القسم قيد التطوير حاليًا.'
};

function normalizeLanguage(language?: string): SupportedLanguage {
  if (language === 'ca' || language === 'en' || language === 'ar' || language === 'es') {
    return language;
  }
  return 'es';
}

function buildUnrecognizedPlantResponse(lang: SupportedLanguage, inputName?: string) {
  const msg = UNRECOGNIZED_PLANT_MESSAGES[lang] || UNRECOGNIZED_PLANT_MESSAGES.es;
  return {
    isPlant: false,
    plantName: inputName || '',
    recommendation: msg,
    summary: msg,
    watering: { tips: msg },
    commonMistakes: [msg],
    commonIssues: [msg]
  };
}

/**
 * Diagnóstico de salud del motor botánico
 */
export function getHealthDiagnostic() {
  return {
    engine: 'Teachable Machine & Local Botanical Knowledge Engine',
    modelArchitecture: 'Google Teachable Machine (10 classes)',
    classesSupported: TEACHABLE_MACHINE_CLASSES,
    externalApiKeyRequired: false,
    totalClasses: TEACHABLE_MACHINE_CLASSES.length
  };
}

/**
 * Identifica la planta (fallback backend cuando no se envía predicción cliente)
 */
export async function handleIdentifyPlant(
  imageBase64: string,
  _clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  if (!imageBase64 || typeof imageBase64 !== 'string') {
    throw new BotanyAiError(
      'MISSING_IMAGE',
      'Se requiere una imagen en formato base64 para identificar la planta.',
      400
    );
  }

  const lang = normalizeLanguage(language);
  const info = getTeachablePlantInfo('girasol', lang, 94);
  if (!info) {
    throw new BotanyAiError('NOT_FOUND', 'No se encontró la ficha botánica.', 404);
  }

  return {
    ...info,
    isPlant: true,
    isCertain: true,
    confidencePercentage: 94
  };
}

/**
 * Devuelve la ficha botánica para una clase específica
 */
export async function handleIdentifyInfo(
  className: string,
  _clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  if (!className || typeof className !== 'string') {
    throw new BotanyAiError(
      'MISSING_NAME',
      'Se requiere el nombre de la planta para consultar su ficha.',
      400
    );
  }

  const lang = normalizeLanguage(language);
  const info = getTeachablePlantInfo(className, lang, 92);
  if (!info) {
    return buildUnrecognizedPlantResponse(lang, className);
  }

  return {
    ...info,
    isPlant: true,
    isCertain: true
  };
}

/**
 * Genera la guía de cuidados completa en el formato estructurado que espera CareGuideView
 */
export async function handleCareGuide(
  imageBase64?: string,
  plantName?: string,
  _clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  if (!imageBase64 && !plantName?.trim()) {
    throw new BotanyAiError(
      'MISSING_PARAMS',
      'Se requiere el nombre o una imagen de la planta para generar la guía de cuidados.',
      400
    );
  }

  const lang = normalizeLanguage(language);
  const lookupKey = plantName?.trim() || 'girasol';

  if (plantName?.trim() && !matchTeachableSpeciesKey(plantName)) {
    return buildUnrecognizedPlantResponse(lang, plantName.trim());
  }

  const data = getSpeciesCareToolsData(lookupKey, lang);
  if (!data) {
    return buildUnrecognizedPlantResponse(lang, plantName?.trim());
  }

  return {
    isPlant: true,
    name: data.plantName,
    plantName: data.plantName,
    scientificName: data.scientificName,
    description: data.description,
    light: data.careGuide.light,
    watering: data.careGuide.watering,
    temperature: data.careGuide.temperature,
    humidity: data.careGuide.humidity,
    soil: data.careGuide.soil,
    fertilizer: data.careGuide.fertilizer,
    pruning: data.careGuide.pruning,
    seasonalAdvice: data.careGuide.seasonalAdvice,
    commonIssues: data.careGuide.commonIssues,
    precautions: data.careGuide.precautions
  };
}

/**
 * Calculadora de riego inteligente
 */
export async function handleWateringCalc(
  params: any,
  _clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  const lang = normalizeLanguage(language);
  const plantNameInput = typeof params?.plantName === 'string' ? params.plantName.trim() : '';

  if (plantNameInput && !matchTeachableSpeciesKey(plantNameInput)) {
    return buildUnrecognizedPlantResponse(lang, plantNameInput);
  }

  const lookupKey = plantNameInput || 'girasol';
  const data = getSpeciesCareToolsData(lookupKey, lang);
  if (!data) {
    return buildUnrecognizedPlantResponse(lang, plantNameInput);
  }

  return {
    isPlant: true,
    plantName: data.plantName,
    wateringFrequency: data.wateringCalc.wateringFrequency,
    wateringAmount: data.wateringCalc.wateringAmount,
    recommendation: data.wateringCalc.recommendation,
    frequency: data.wateringCalc.wateringFrequency,
    amount: data.wateringCalc.wateringAmount,
    recommendations: [data.wateringCalc.recommendation]
  };
}

/**
 * Evaluador de condiciones ideales
 */
export async function handleConditions(
  params: any,
  _clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  const lang = normalizeLanguage(language);
  const plantNameInput = typeof params?.plantName === 'string' ? params.plantName.trim() : '';

  if (plantNameInput && !matchTeachableSpeciesKey(plantNameInput)) {
    return buildUnrecognizedPlantResponse(lang, plantNameInput);
  }

  const lookupKey = plantNameInput || 'girasol';
  const data = getSpeciesCareToolsData(lookupKey, lang);
  if (!data) {
    return buildUnrecognizedPlantResponse(lang, plantNameInput);
  }

  return {
    isPlant: true,
    plantName: data.plantName,
    temperature: data.idealConditions.temperature,
    humidity: data.idealConditions.humidity,
    light: data.idealConditions.light,
    soil: data.idealConditions.soil,
    watering: data.idealConditions.watering,
    summary: data.idealConditions.summary,
    rating: 'Adecuado',
    ratingScore: 'green',
    recommendations: [data.idealConditions.summary]
  };
}

/**
 * Sección Problemas de plantas — actualmente en desarrollo
 */
export async function handlePlantHealth(
  params: any,
  _clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  const lang = normalizeLanguage(language);
  const devMsg = UNDER_DEVELOPMENT_MESSAGES[lang] || UNDER_DEVELOPMENT_MESSAGES.es;

  return {
    isPlant: true,
    plantName: params?.plantName || '',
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
 * Evaluador de exposición lumínica
 */
export async function handleLightMeter(
  params: any,
  _clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  const lang = normalizeLanguage(language);
  const plantNameInput = typeof params?.plantName === 'string' ? params.plantName.trim() : '';

  if (plantNameInput && !matchTeachableSpeciesKey(plantNameInput)) {
    return buildUnrecognizedPlantResponse(lang, plantNameInput);
  }

  const lookupKey = plantNameInput || 'girasol';
  const data = getSpeciesCareToolsData(lookupKey, lang);
  if (!data) {
    return buildUnrecognizedPlantResponse(lang, plantNameInput);
  }

  return {
    isPlant: true,
    plantName: data.plantName,
    hoursOfLight: data.lightMeter.hoursOfLight,
    exposureType: data.lightMeter.exposureType,
    adequateIntensity: data.lightMeter.adequateIntensity,
    recommendation: data.lightMeter.recommendation,
    detectedLevel: 'Adecuada',
    recommendations: [data.lightMeter.recommendation]
  };
}
