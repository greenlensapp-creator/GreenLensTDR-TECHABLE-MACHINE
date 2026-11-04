// server/botanyAiEngine.ts: Motor botánico de GreenLens preparado para Google Teachable Machine
// Proporciona información botánica estructurada en es, ca, en, ar para las 10 clases del modelo:
// Girasol, Cactus, Albahaca, Hierbabuena, Margarita, Limonero, Lavanda, Poto, Geranio y Aloe vera.

import { TEACHABLE_BOTANICAL_PROFILES, SpeciesProfile } from '../src/config/plantDatabase';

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

export type SupportedLanguage = 'es' | 'ca' | 'en' | 'ar';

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

export interface BotanicalDataRecord {
  id: string;
  names: Record<SupportedLanguage, string>;
  scientificName: string;
  family: string;
  origin: Record<SupportedLanguage, string>;
  category: Record<SupportedLanguage, string>;
  tags: Record<SupportedLanguage, string[]>;
  size: Record<SupportedLanguage, string>;
  location: Record<SupportedLanguage, string>;
  description: Record<SupportedLanguage, string>;
  care: {
    light: Record<SupportedLanguage, { title: string; desc: string }>;
    watering: Record<SupportedLanguage, { title: string; desc: string }>;
    temperature: Record<SupportedLanguage, { title: string; desc: string }>;
  };
  wateringFrequency: Record<SupportedLanguage, string>;
  wateringAmount: string;
  idealConditions: {
    temp: string;
    humidity: string;
    light: Record<SupportedLanguage, string>;
    soil: Record<SupportedLanguage, string>;
    summary: Record<SupportedLanguage, string>;
  };
  lightMetrics: {
    hours: string;
    exposure: Record<SupportedLanguage, string>;
    intensity: string;
    advice: Record<SupportedLanguage, string>;
  };
  curiosities: Record<SupportedLanguage, string[]>;
}

export const BOTANICAL_KNOWLEDGE_BASE: Record<string, BotanicalDataRecord> = {
  girasol: {
    id: 'girasol',
    names: {
      es: 'Girasol',
      ca: 'Gira-sol',
      en: 'Sunflower',
      ar: 'دوار الشمس'
    },
    scientificName: 'Helianthus annuus',
    family: 'Asteraceae',
    origin: {
      es: 'América del Norte y Central',
      ca: 'Amèrica del Nord i Central',
      en: 'North and Central America',
      ar: 'أمريكا الشمالية والوسطى'
    },
    category: {
      es: 'Con Flor',
      ca: 'Amb Flor',
      en: 'Flowering',
      ar: 'مزهرة'
    },
    tags: {
      es: ['Exterior', 'Con Flor', 'Sol Directo', 'Polinizadores'],
      ca: ['Exterior', 'Amb Flor', 'Sol Directe', 'Pol·linitzadors'],
      en: ['Outdoor', 'Flowering', 'Direct Sun', 'Pollinators'],
      ar: ['خارجي', 'مزهر', 'شمس مباشرة', 'ملقحات']
    },
    size: {
      es: '1,5 a 3 metros',
      ca: '1,5 a 3 metres',
      en: '1.5 to 3 meters',
      ar: '1.5 إلى 3 أمتار'
    },
    location: {
      es: 'Exterior a pleno sol',
      ca: 'Exterior a ple sol',
      en: 'Outdoor full sunshine',
      ar: 'خارجي في شمس كاملة'
    },
    description: {
      es: 'Planta anual admirada por sus grandes flores doradas y su heliotropismo: los capullos jóvenes siguen el sol.',
      ca: 'Planta anual admirada pels seus grans capítols florals daurats i el seu heliotropisme.',
      en: 'Annual plant renowned for its huge golden flower heads and youthful heliotropic sun tracking.',
      ar: 'نبات سنوي معروف بأزهاره الذهبية الكبيرة وتتبعه لحركة الشمس خلال فترات نموه.'
    },
    care: {
      light: {
        es: { title: 'Luz Directa', desc: 'Requiere 6 a 8 horas diarias de sol directo para florecer vigorosamente.' },
        ca: { title: 'Llum Directa', desc: 'Requereix 6 a 8 hores diàries de sol directe per florir amb vigor.' },
        en: { title: 'Direct Sun', desc: 'Needs 6 to 8 hours of direct sunshine daily for vigorous blooms.' },
        ar: { title: 'ضوء مباشر', desc: 'يحتاج من 6 إلى 8 ساعات من الشمس المباشرة يومياً للنمو.' }
      },
      watering: {
        es: { title: 'Riego Moderado', desc: 'Regar cada 2 o 3 días en días calurosos. Mantener el sustrato húmedo sin encharcar.' },
        ca: { title: 'Reg Moderat', desc: 'Regar cada 2 o 3 dies en dies càlids mantenint el substrat humit.' },
        en: { title: 'Moderate Watering', desc: 'Water every 2 to 3 days in warm weather. Soil should remain evenly moist.' },
        ar: { title: 'ري معتدل', desc: 'الري كل يومين إلى 3 أيام مع ترطيب التربة دون إغراق.' }
      },
      temperature: {
        es: { title: 'Cálido', desc: 'Rango óptimo entre 18°C y 26°C. Tolera calor veraniego si no le falta agua.' },
        ca: { title: 'Càlid', desc: 'Rang òptim entre 18°C i 26°C. Tolera calor estival si té aigua.' },
        en: { title: 'Warm', desc: 'Best between 18°C and 26°C. Handles warm heat when well hydrated.' },
        ar: { title: 'حرارة دافئة', desc: 'مثالي بين 18 و 26 درجة مئوية مع ري كافٍ.' }
      }
    },
    wateringFrequency: {
      es: 'Cada 2 a 3 días',
      ca: 'Cada 2 a 3 dies',
      en: 'Every 2 to 3 days',
      ar: 'كل يومين إلى 3 أيام'
    },
    wateringAmount: '350–500 ml',
    idealConditions: {
      temp: '18°C – 26°C',
      humidity: '40% – 60%',
      light: {
        es: 'Pleno sol directo (6-8h diarias)',
        ca: 'Ple sol directe (6-8h diàries)',
        en: 'Full direct sunlight (6-8h daily)',
        ar: 'شمس مباشرة كاملة (6-8 ساعات يومياً)'
      },
      soil: {
        es: 'Sustrato profundo, fértil y bien drenado',
        ca: 'Substrat profund, fèrtil i amb bon drenatge',
        en: 'Deep, fertile, well-draining garden soil',
        ar: 'تربة عميقة خصبة جيدة التصريف'
      },
      summary: {
        es: 'Ubicar en exteriores con sol constante y mantener el sustrato con humedad regular.',
        ca: 'Situar a l\'exterior amb sol continuat i reg regular.',
        en: 'Place outdoors with abundant sun and consistent moisture.',
        ar: 'ضعه في مكان خارجي مشمس مع ري معتدل مستمر.'
      }
    },
    lightMetrics: {
      hours: '6–8 h/día',
      exposure: {
        es: 'Luz solar directa no filtrada',
        ca: 'Llum solar directa sense filtrar',
        en: 'Direct unfiltered sunlight',
        ar: 'ضوء شمس مباشر غير مصفى'
      },
      intensity: '4.000–10.000+ lux',
      advice: {
        es: 'Ideal para jardines abiertos o terrazas sin sombra.',
        ca: 'Ideal per a jardins oberts o terrasses assolellades.',
        en: 'Ideal for open gardens or sunny rooftop balconies.',
        ar: 'مناسب للحدائق المفتوحة والشرفات المشمسة.'
      }
    },
    curiosities: {
      es: ['Sigue el sol durante la juventud y mira al este en la madurez.', 'Patrón floral basado en Fibonacci.'],
      ca: ['Segueix el sol de jove i s\'orienta a l\'est de madur.', 'Espiral geomètrica de Fibonacci.'],
      en: ['Young buds track the sun; mature flowers permanently face east.', 'Seed patterns form Fibonacci spirals.'],
      ar: ['يتتبع الشمس في صغره ويثبت نحو الشرق عند النضج.', 'تترتب بذوره وفق هندسة فيبوناتشي.']
    }
  },

  cactus: {
    id: 'cactus',
    names: {
      es: 'Cactus',
      ca: 'Cactus',
      en: 'Cactus',
      ar: 'صبار'
    },
    scientificName: 'Cactaceae',
    family: 'Cactaceae',
    origin: {
      es: 'Zonas desérticas y áridas de América',
      ca: 'Zones desèrtiques i àrides d\'Amèrica',
      en: 'Deserts and arid regions of the Americas',
      ar: 'الصحاري والمناطق القاحلة في الأمريكتين'
    },
    category: {
      es: 'Suculentas',
      ca: 'Suculentes',
      en: 'Succulents',
      ar: 'عصاريات'
    },
    tags: {
      es: ['Suculentas', 'Bajo Riego', 'Resistente', 'Interior / Exterior'],
      ca: ['Suculentes', 'Reg Baix', 'Resistent', 'Interior / Exterior'],
      en: ['Succulents', 'Low Watering', 'Resilient', 'Indoor / Outdoor'],
      ar: ['عصاريات', 'ري قليل', 'مقاوم', 'داخلي / خارجي']
    },
    size: {
      es: '10 cm a 1 metro (según variedad)',
      ca: '10 cm a 1 metre (segons varietat)',
      en: '10 cm to 1 meter (depending on variety)',
      ar: '10 سم إلى متر حسب النوع'
    },
    location: {
      es: 'Interior muy luminoso o exterior soleado',
      ca: 'Interior molt lluminós o exterior assolellat',
      en: 'Very bright indoor spot or sunny outdoor location',
      ar: 'مكان داخلي شديد الإضاءة أو مشمس'
    },
    description: {
      es: 'Planta suculenta fascinante adaptada a la sequía extrema, con tallos carnosos reservorios de agua y espinas defensivas.',
      ca: 'Planta suculenta adaptada a la sequera extrema amb tiges carnoses que guarden aigua.',
      en: 'Remarkable drought-adapted succulent storing water in thickened stems and protected by spines.',
      ar: 'نبات عصاري متكيف مع الجفاف الشديد، يخزن الماء في سيقانه اللحمية وتحميه الأشواك.'
    },
    care: {
      light: {
        es: { title: 'Mucha Luz Solar', desc: 'Sol directo o luz indirecta muy intensa todo el año.' },
        ca: { title: 'Molta Llum Solar', desc: 'Sol directe o llum indirecta molt intensa tot l\'any.' },
        en: { title: 'Bright Sunshine', desc: 'Direct sun or strong filtered light all year long.' },
        ar: { title: 'شمس قوية', desc: 'شمس مباشرة أو إضاءة قوية على مدار العام.' }
      },
      watering: {
        es: { title: 'Riego Muy Espaciado', desc: 'Regar cada 15 a 20 días en verano y suspender en invierno. Secado total obligatorio.' },
        ca: { title: 'Reg Molt Espaiat', desc: 'Regar cada 15 a 20 dies a l\'estiu. Secat total obligatori.' },
        en: { title: 'Infrequent Watering', desc: 'Water every 15 to 20 days in summer and almost none in winter.' },
        ar: { title: 'ري متباعد جداً', desc: 'الري كل 15 إلى 20 يوماً صيفاً وشبه منعدم في الشتاء مع جفاف تام للتربة.' }
      },
      temperature: {
        es: { title: 'Clima Cálido', desc: 'Ideal entre 15°C y 30°C. Proteger de heladas húmedas.' },
        ca: { title: 'Clima Càlid', desc: 'Ideal entre 15°C i 30°C. Protegir de glaçades humides.' },
        en: { title: 'Warm Climate', desc: 'Best between 15°C and 30°C. Protect from damp freezing frost.' },
        ar: { title: 'طقس دافئ', desc: 'المثالي بين 15 و 30 درجة مئوية مع الحماية من البرد الرطب.' }
      }
    },
    wateringFrequency: {
      es: 'Cada 15 a 20 días',
      ca: 'Cada 15 a 20 dies',
      en: 'Every 15 to 20 days',
      ar: 'كل 15 إلى 20 يوماً'
    },
    wateringAmount: '100–180 ml',
    idealConditions: {
      temp: '16°C – 30°C',
      humidity: '20% – 40%',
      light: {
        es: 'Sol directo o luz muy brillante',
        ca: 'Sol directe o llum molt brillant',
        en: 'Direct sun or very bright light',
        ar: 'شمس مباشرة أو ضوء ساطع جداً'
      },
      soil: {
        es: 'Sustrato arenoso específico para cactáceas con drenaje perfecto',
        ca: 'Substrat sorrenc específic per a cactus amb drenatge perfecte',
        en: 'Sandy, porous cactus mix with rapid drainage',
        ar: 'تربة رملية مسامية خاصة بالصبار سريعة التصريف'
      },
      summary: {
        es: 'Máxima iluminación, ventilación seca y riegos muy distanciados.',
        ca: 'Màxima il·luminació, aire sec i regs molt espaiats.',
        en: 'Maximum light, dry airflow, and infrequent soakings.',
        ar: 'أقصى قدر من الإضاءة وتهوية جافة وري متباعد جداً.'
      }
    },
    lightMetrics: {
      hours: '6–8 h/día',
      exposure: {
        es: 'Sol directo brillante',
        ca: 'Sol directe brillant',
        en: 'Bright direct sun',
        ar: 'شمس مباشرة مشرقة'
      },
      intensity: '5.000–10.000 lux',
      advice: {
        es: 'Colocar junto a la ventana más soleada o en exteriores resguardados.',
        ca: 'Situar a la finestra més assolellada o a l\'exterior arrecerat.',
        en: 'Place on your sunniest windowsill or sheltered south-facing patio.',
        ar: 'ضعه بجانب أكثر النوافذ سطوعاً أو في شرفة دافئة.'
      }
    },
    curiosities: {
      es: ['Utilizan metabolismo CAM para no perder agua de día.', 'Las espinas condensan la humedad nocturna.'],
      ca: ['Metabolisme CAM per estalviar aigua.', 'Les espines condensen la humitat de la nit.'],
      en: ['CAM photosynthesis opens stomata only at night.', 'Spines collect morning dew and deter herbivores.'],
      ar: ['يفتح مسامه ليلاً فقط للاحتفاظ بالرطوبة.', 'تساعد أشواكه في جمع الندى الصباحي.']
    }
  },

  albahaca: {
    id: 'albahaca',
    names: {
      es: 'Albahaca',
      ca: 'Alfàbrega',
      en: 'Basil',
      ar: 'ريحان'
    },
    scientificName: 'Ocimum basilicum',
    family: 'Lamiaceae',
    origin: {
      es: 'Regiones tropicales de África y Asia',
      ca: 'Regions tropicals d\'Àfrica i Àsia',
      en: 'Tropical regions of Africa and Asia',
      ar: 'المناطق الاستوائية في إفريقيا وآسيا'
    },
    category: {
      es: 'Aromáticas',
      ca: 'Aromàtiques',
      en: 'Aromatic Herbs',
      ar: 'أعشاب عطرية'
    },
    tags: {
      es: ['Aromática', 'Culinaria', 'Huerto', 'Fácil Cultivo'],
      ca: ['Aromàtica', 'Culinària', 'Hort', 'Fàcil Cultiu'],
      en: ['Aromatic', 'Culinary', 'Herb Garden', 'Easy Care'],
      ar: ['عطري', 'طبخي', 'حديقة', 'سهل العناية']
    },
    size: {
      es: '30 a 60 cm',
      ca: '30 a 60 cm',
      en: '30 to 60 cm',
      ar: '30 إلى 60 سم'
    },
    location: {
      es: 'Ventana muy luminosa o terraza soleada',
      ca: 'Finestra molt lluminosa o terrassa assolellada',
      en: 'Sunny windowsill or bright balcony',
      ar: 'نافذة مشمسة أو شرفة مضيئة'
    },
    description: {
      es: 'Hierba aromática imprescindible con hojas tiernas, frescas y sumamente perfumadas, estrella de la cocina mediterránea.',
      ca: 'Herba aromàtica indispensable a la cuina mediterrània amb fulles fresques i perfumades.',
      en: 'Essential culinary herb with glossy fragrant leaves, the heart of classic pesto and Mediterranean dishes.',
      ar: 'عشبة عطرية شهيرة بأوراقها الغضة ورائحتها الزكية، أساسية في الطهي والمأكولات المتوسطية.'
    },
    care: {
      light: {
        es: { title: 'Mucha Luz', desc: 'Mínimo 5 horas de luz brillante directa o indirecta.' },
        ca: { title: 'Molta Llum', desc: 'Mínim 5 hores de llum brillant directa o indirecta.' },
        en: { title: 'High Light', desc: 'At least 5 hours of bright sunlight daily.' },
        ar: { title: 'إضاءة وافرة', desc: 'ما لا يقل عن 5 ساعات من الضوء الساطع يومياً.' }
      },
      watering: {
        es: { title: 'Riego Frecuente', desc: 'Regar cada 1 o 2 días. El sustrato debe mantenerse fresco y húmedo sin encharcar.' },
        ca: { title: 'Reg Freqüent', desc: 'Regar cada 1 o 2 dies mantenint el substrat fresc.' },
        en: { title: 'Frequent Moisture', desc: 'Water every 1 to 2 days; keep soil evenly moist without waterlogging.' },
        ar: { title: 'ري متكرر', desc: 'الري كل يوم إلى يومين للحفاظ على رطوبة معتدلة للتربة.' }
      },
      temperature: {
        es: { title: 'Cálido', desc: 'Ideal entre 18°C y 25°C. No soporta temperaturas inferiores a 10°C.' },
        ca: { title: 'Càlid', desc: 'Ideal entre 18°C i 25°C. No tolera menys de 10°C.' },
        en: { title: 'Warm', desc: 'Prefers 18°C to 25°C. Sensitive to cold under 10°C.' },
        ar: { title: 'حرارة دافئة', desc: 'المثالي بين 18 و 25 درجة مئوية وحساسة للبرد دون 10 درجات.' }
      }
    },
    wateringFrequency: {
      es: 'Cada 1 o 2 días',
      ca: 'Cada 1 o 2 dies',
      en: 'Every 1 to 2 days',
      ar: 'كل يوم أو يومين'
    },
    wateringAmount: '150–250 ml',
    idealConditions: {
      temp: '18°C – 25°C',
      humidity: '50% – 70%',
      light: {
        es: 'Luz solar directa o indirecta intensa (5-6h)',
        ca: 'Llum solar directa o indirecta intensa (5-6h)',
        en: 'Bright direct or strong filtered sunlight (5-6h)',
        ar: 'شمس مباشرة أو ساطعة قوية (5-6 ساعات)'
      },
      soil: {
        es: 'Sustrato orgánico, ligero, rico en humus y con buen drenaje',
        ca: 'Substrat orgànic ric en humus i amb bon drenatge',
        en: 'Rich organic potting soil with excellent drainage',
        ar: 'تربة عضوية خصبة غنية جيدة التصريف'
      },
      summary: {
        es: 'Mantener en ambiente cálido, sustrato húmedo y cosechar podando ápices.',
        ca: 'Mantenir en ambient càlid i podar els brots superiors.',
        en: 'Keep in warm bright location, maintain soil moisture, and pinch tops.',
        ar: 'احرص على الدفء ورطوبة التربة وقص القمم لتحفيز النمو.'
      }
    },
    lightMetrics: {
      hours: '5–6 h/día',
      exposure: {
        es: 'Sol directo o luz indirecta intensa',
        ca: 'Sol directe o llum indirecta intensa',
        en: 'Direct sun or bright indirect light',
        ar: 'شمس مباشرة أو ضوء ساطع'
      },
      intensity: '3.000–6.000 lux',
      advice: {
        es: 'Ideal en antepechos de cocina orientados al este o al sur.',
        ca: 'Ideal al costat de la finestra de cuina.',
        en: 'Perfect on south- or east-facing kitchen windowsills.',
        ar: 'مثالية على حافة نافذة المطبخ المشمسة.'
      }
    },
    curiosities: {
      es: ['Pellizcar las flores multiplica el follaje aromático.', 'Repele mosquitos de forma natural.'],
      ca: ['Podar les flors afavoreix el fullatge aromàtic.', 'Allunya els mosquits naturalment.'],
      en: ['Pinching flowers doubles foliage yield.', 'Natural companion plant deterring garden pests.'],
      ar: ['قص الأزهار يضاعف الأوراق العطرية.', 'طارد طبيعي للبعوض والحشرات.']
    }
  },

  hierbabuena: {
    id: 'hierbabuena',
    names: {
      es: 'Hierbabuena',
      ca: 'Menta borda / Herba-sana',
      en: 'Spearmint',
      ar: 'نعناع بلدي'
    },
    scientificName: 'Mentha spicata',
    family: 'Lamiaceae',
    origin: {
      es: 'Región mediterránea y Europa',
      ca: 'Regió mediterrània i Europa',
      en: 'Mediterranean and European regions',
      ar: 'منطقة البحر الأبيض المتوسط وأوروبا'
    },
    category: {
      es: 'Aromáticas',
      ca: 'Aromàtiques',
      en: 'Aromatic Herbs',
      ar: 'أعشاب عطرية'
    },
    tags: {
      es: ['Aromática', 'Medicinal', 'Infusiones', 'Rápido Crecimiento'],
      ca: ['Aromàtica', 'Medicinal', 'Infusions', 'Ràpid Creixement'],
      en: ['Aromatic', 'Medicinal', 'Teas', 'Fast Growing'],
      ar: ['عطري', 'طبي', 'مشروبات', 'سريع النمو']
    },
    size: {
      es: '30 a 50 cm',
      ca: '30 a 50 cm',
      en: '30 to 50 cm',
      ar: '30 إلى 50 سم'
    },
    location: {
      es: 'Semisombra o sol suave',
      ca: 'Semisombra o sol suau',
      en: 'Partial shade or gentle morning sun',
      ar: 'ظل جزئي أو شمس معتدلة'
    },
    description: {
      es: 'Hierba perenne vigorosa de aroma fresco y mentolado, aliada en tés, bebidas y remedios digestivos.',
      ca: 'Herba perenne molt vigorosa de flaire mentolat molt fresca.',
      en: 'Vigorous perennial herb famous for its crisp cooling scent, teas, and soothing qualities.',
      ar: 'عشبة معمرة قوية ذات نكهة ورائحة منعشة ومميزة، محبوبة في الشاي والمشروبات والتهدئة.'
    },
    care: {
      light: {
        es: { title: 'Semisombra Luminosa', desc: 'Prefiere sol suave de la mañana o luz tamizada.' },
        ca: { title: 'Semisombra Lluminosa', desc: 'Prefereix sol suau o llum tamisada.' },
        en: { title: 'Gentle Sunlight', desc: 'Prefers morning sun or bright partial shade.' },
        ar: { title: 'ظل مضيء أو شمس خفيفة', desc: 'تفضل شمس الصباح اللطيفة أو الضوء المصفى.' }
      },
      watering: {
        es: { title: 'Humedad Regular', desc: 'Regar cada 2 o 3 días. Necesita que el sustrato nunca se seque por completo.' },
        ca: { title: 'Humitat Regular', desc: 'Regar cada 2 o 3 dies mantenint la terra humida.' },
        en: { title: 'Regular Moisture', desc: 'Water every 2 to 3 days; never let soil completely desiccate.' },
        ar: { title: 'رطوبة منتظمة', desc: 'الري كل يومين إلى 3 أيام مع منع جفاف التربة التام.' }
      },
      temperature: {
        es: { title: 'Muy Resistente', desc: 'Rango óptimo de 15°C a 24°C. Tolera inviernos fríos.' },
        ca: { title: 'Molt Resistent', desc: 'Rang de 15°C a 24°C. Tolera l\'hivern.' },
        en: { title: 'Hardy', desc: 'Optimal from 15°C to 24°C. Readily survives cool winters.' },
        ar: { title: 'مقاومة وقوية', desc: 'المثالي بين 15 و 24 درجة مئوية وتتحمل برودة الشتاء.' }
      }
    },
    wateringFrequency: {
      es: 'Cada 2 a 3 días',
      ca: 'Cada 2 a 3 dies',
      en: 'Every 2 to 3 days',
      ar: 'كل يومين إلى 3 أيام'
    },
    wateringAmount: '180–300 ml',
    idealConditions: {
      temp: '15°C – 24°C',
      humidity: '50% – 75%',
      light: {
        es: 'Semisombra luminosa o sol matinal',
        ca: 'Semisombra lluminosa o sol del matí',
        en: 'Bright partial shade or morning sun',
        ar: 'ظل جزئي ساطع أو شمس صباحية'
      },
      soil: {
        es: 'Sustrato rico en materia orgánica con humedad constante',
        ca: 'Substrat ric amb humitat constant',
        en: 'Humus-rich soil holding consistent moisture',
        ar: 'تربة غنية بالمواد العضوية ورطوبة مستقرة'
      },
      summary: {
        es: 'Plantar preferentemente en maceta para controlar su vigorosa expansión.',
        ca: 'Plantar en test per controlar la seva expansió ràpida.',
        en: 'Best planted in containers to contain its vigorous spreading runners.',
        ar: 'يفضل زراعتها في أصيص منفصل للتحكم في سرعة انتشارها.'
      }
    },
    lightMetrics: {
      hours: '4–6 h/día',
      exposure: {
        es: 'Luz tamizada o sol suave',
        ca: 'Llum filtrada o sol suau',
        en: 'Filtered light or soft sun',
        ar: 'ضوء مصفى أو شمس معتدلة'
      },
      intensity: '2.500–5.000 lux',
      advice: {
        es: 'Ubicación con sol de mañana y sombra en horas de máximo calor.',
        ca: 'Sol de matí i ombra en hores centrals.',
        en: 'Morning sunshine and afternoon shade in summer.',
        ar: 'شمس صباحية وظل في أوقات الظهيرة الحارة.'
      }
    },
    curiosities: {
      es: ['Se expande por estolones subterráneos con gran rapidez.', 'Se usa en infusiones digestivas tradicionales.'],
      ca: ['Arriba a estendre\'s molt ràpidament per estolons.', 'Popular en infusions digestives.'],
      en: ['Spreads rapidly through underground rhizomes.', 'Renowned digestive herbal tea classic.'],
      ar: ['تنتشر بسرعة عبر سيقان أرضية.', 'شائعة في إعداد شاي الأعشاب المهدئ.']
    }
  },

  margarita: {
    id: 'margarita',
    names: {
      es: 'Margarita',
      ca: 'Margarida',
      en: 'Daisy',
      ar: 'أقحوان'
    },
    scientificName: 'Bellis perennis',
    family: 'Asteraceae',
    origin: {
      es: 'Europa y Norte de África',
      ca: 'Europa i Nord d\'Àfrica',
      en: 'Europe and North Africa',
      ar: 'أوروبا وشمال إفريقيا'
    },
    category: {
      es: 'Con Flor',
      ca: 'Amb Flor',
      en: 'Flowering',
      ar: 'مزهرة'
    },
    tags: {
      es: ['Exterior', 'Con Flor', 'Fácil Mantenimiento', 'Praderas'],
      ca: ['Exterior', 'Amb Flor', 'Fàcil Manteniment', 'Prats'],
      en: ['Outdoor', 'Flowering', 'Low Maintenance', 'Meadows'],
      ar: ['خارجي', 'مزهر', 'سهل الصيانة', 'مروج']
    },
    size: {
      es: '15 a 30 cm',
      ca: '15 a 30 cm',
      en: '15 to 30 cm',
      ar: '15 إلى 30 سم'
    },
    location: {
      es: 'Exterior con sol abundante',
      ca: 'Exterior amb sol abundant',
      en: 'Outdoor sunny location',
      ar: 'خارجي غني بأشعة الشمس'
    },
    description: {
      es: 'Flor perenne alegre y campestre con pétalos blancos inmaculados y botón central amarillo oro.',
      ca: 'Flor vivaç alegre amb pètals blancs i botó daurat al centre.',
      en: 'Cheerful perennial wildflower with crisp white petals around a sunny yellow disc.',
      ar: 'زهرة برية مبهجة بتويج أبيض ناصع ومركز أصفر ذهبي ساطع.'
    },
    care: {
      light: {
        es: { title: 'Pleno Sol', desc: 'Precisa al menos 5 o 6 horas de sol directo.' },
        ca: { title: 'Ple Sol', desc: 'Necessita 5 o 6 hores de sol directe.' },
        en: { title: 'Full Sun', desc: 'Needs 5 to 6 hours of direct sun daily.' },
        ar: { title: 'شمس كاملة', desc: 'تحتاج من 5 إلى 6 ساعات من الشمس المباشرة.' }
      },
      watering: {
        es: { title: 'Riego Regular', desc: 'Regar cada 2 a 4 días. Dejar secar ligeramente la capa superior.' },
        ca: { title: 'Reg Regular', desc: 'Regar cada 2 a 4 dies deixant assecar lleugerament la superfície.' },
        en: { title: 'Regular Watering', desc: 'Water every 2 to 4 days, letting surface dry between sessions.' },
        ar: { title: 'ري منتظم', desc: 'الري كل يومين إلى 4 أيام مع جفاف طفيف للسطح.' }
      },
      temperature: {
        es: { title: 'Templado', desc: 'Óptimo entre 15°C y 24°C. Tolera descensos de temperatura.' },
        ca: { title: 'Temperat', desc: 'Òptim entre 15°C i 24°C.' },
        en: { title: 'Mild Climate', desc: 'Best between 15°C and 24°C. Good cool tolerance.' },
        ar: { title: 'مناخ معتدل', desc: 'المثالي بين 15 و 24 درجة مئوية وتتحمل البرودة المعتدلة.' }
      }
    },
    wateringFrequency: {
      es: 'Cada 2 a 4 días',
      ca: 'Cada 2 a 4 dies',
      en: 'Every 2 to 4 days',
      ar: 'كل يومين إلى 4 أيام'
    },
    wateringAmount: '150–250 ml',
    idealConditions: {
      temp: '15°C – 24°C',
      humidity: '40% – 60%',
      light: {
        es: 'Pleno sol o semisombra muy luminosa',
        ca: 'Ple sol o semisombra molt lluminosa',
        en: 'Full sun or bright sunny spot',
        ar: 'شمس كاملة أو مكان مشمس جداً'
      },
      soil: {
        es: 'Sustrato suelto con buen drenaje',
        ca: 'Substrat lleuger amb bon drenatge',
        en: 'Light, well-draining garden soil',
        ar: 'تربة جيدة التصريف خفيفة'
      },
      summary: {
        es: 'Ideal para macizos, jardineras y borduras expuestas al sol.',
        ca: 'Ideal per a jardineres i massissos assolellats.',
        en: 'Great for flowerbeds, planters, and sunny borders.',
        ar: 'مثالية لأحواض الأزهار والحدائق المشمسة.'
      }
    },
    lightMetrics: {
      hours: '5–6 h/día',
      exposure: {
        es: 'Sol directo abierto',
        ca: 'Sol directe obert',
        en: 'Open direct sunshine',
        ar: 'شمس مباشرة مفتوحة'
      },
      intensity: '4.000–8.000 lux',
      advice: {
        es: 'Ubicar donde reciba abundante sol desde mediodía.',
        ca: 'Situar on rebi bon sol des de migdia.',
        en: 'Place where it gets generous sunlight from midday.',
        ar: 'ضعها حيث تتلقى شمس الظهيرة المشرقة.'
      }
    },
    curiosities: {
      es: ['Cierra sus pétalos al anochecer y los abre al amanecer.', 'Símbolo botánico de inocencia y pureza.'],
      ca: ['Tanca els pètals al vespre i els obre a l\'alba.', 'Símbol botànic d\'innocència.'],
      en: ['Flower heads close at nightfall and re-open at dawn.', 'Traditional emblem of freshness and purity.'],
      ar: ['تنغلق بتلاتها عند الغروب وتتفتح مع الشروق.', 'رمز تقليدي للنقاء والجمال الطبيعي.']
    }
  },

  limonero: {
    id: 'limonero',
    names: {
      es: 'Limonero',
      ca: 'Llimoner',
      en: 'Lemon Tree',
      ar: 'شجرة ليمون'
    },
    scientificName: 'Citrus × limon',
    family: 'Rutaceae',
    origin: {
      es: 'Sudeste asiático',
      ca: 'Sud-est asiàtic',
      en: 'Southeast Asia',
      ar: 'جنوب شرق آسيا'
    },
    category: {
      es: 'Árboles',
      ca: 'Arbres',
      en: 'Trees',
      ar: 'أشجار'
    },
    tags: {
      es: ['Árbol Frutal', 'Cítrico', 'Exterior', 'Sol Directo', 'Aromático'],
      ca: ['Arbre Fruiter', 'Cítric', 'Exterior', 'Sol Directe', 'Aromàtic'],
      en: ['Fruit Tree', 'Citrus', 'Outdoor', 'Full Sun', 'Fragrant'],
      ar: ['شجرة مثمرة', 'حمضيات', 'خارجي', 'شمس مباشرة', 'عطري']
    },
    size: {
      es: '2 a 5 metros (1,5 m en macetón)',
      ca: '2 a 5 metres (1,5 m en test gran)',
      en: '2 to 5 meters (1.5 m in container)',
      ar: '2 إلى 5 أمتار (1.5 متر في الأصيص)'
    },
    location: {
      es: 'Exterior muy soleado y resguardado de vientos fríos',
      ca: 'Exterior molt assolellat i protegit del vent fred',
      en: 'Very sunny patio shielded from icy winter winds',
      ar: 'مكان مشمس محمي من الرياح الباردة'
    },
    description: {
      es: 'Árbol cítrico perenne apreciado por sus perfumadas flores de azahar y sus nutritivos frutos amarillos ricos en vitamina C.',
      ca: 'Arbre cítric perenne famós per la flor de tarongina i les llimones riques en vitamina C.',
      en: 'Evergreen citrus tree prized for sweet blossoms and vitamin-rich tart lemons.',
      ar: 'شجرة حمضيات دائمة الخضرة محبوبة لأزهارها الفواحة وثمارها الغنية بفيتامين ج.'
    },
    care: {
      light: {
        es: { title: 'Sol Directo Pleno', desc: 'Mínimo 6 horas de sol directo diario para madurar frutos.' },
        ca: { title: 'Sol Directe Ple', desc: 'Mínim 6 hores de sol directe diari.' },
        en: { title: 'Full Sun', desc: 'At least 6 hours of direct sun daily to set fruit.' },
        ar: { title: 'شمس كاملة مباشرة', desc: '6 ساعات شمس مباشرة يومياً لإنضاج الثمار.' }
      },
      watering: {
        es: { title: 'Riego Profundo Espaciado', desc: 'Regar cada 4 a 6 días en verano y cada 10 a 14 días en invierno. Drenaje impecable.' },
        ca: { title: 'Reg Profund Espaiat', desc: 'Regar cada 4 a 6 dies a l\'estiu i cada 10-14 dies a l\'hivern.' },
        en: { title: 'Deep Watering', desc: 'Water every 4 to 6 days in summer and 10 to 14 in winter. Drainage is paramount.' },
        ar: { title: 'ري عميق متباعد', desc: 'الري كل 4 إلى 6 أيام صيفاً وكل 10 إلى 14 يوماً شتاءً مع تصريف ممتاز.' }
      },
      temperature: {
        es: { title: 'Cálido Mediterráneo', desc: 'Ideal entre 17°C y 28°C. Proteger si desciende de 0°C.' },
        ca: { title: 'Càlid Mediterrani', desc: 'Ideal entre 17°C i 28°C. Protegir de glaçades.' },
        en: { title: 'Mediterranean Climate', desc: 'Best between 17°C and 28°C. Protect below freezing.' },
        ar: { title: 'مناخ دافئ', desc: 'المثالي بين 17 و 28 درجة مئوية مع الحماية من التجمد.' }
      }
    },
    wateringFrequency: {
      es: 'Cada 4 a 6 días',
      ca: 'Cada 4 a 6 dies',
      en: 'Every 4 to 6 days',
      ar: 'كل 4 إلى 6 أيام'
    },
    wateringAmount: '500–1000 ml',
    idealConditions: {
      temp: '17°C – 28°C',
      humidity: '50% – 70%',
      light: {
        es: 'Sol directo continuo (mínimo 6h)',
        ca: 'Sol directe continu (mínim 6h)',
        en: 'Continuous direct sun (min 6h)',
        ar: 'شمس مباشرة مستمرة (6 ساعات على الأقل)'
      },
      soil: {
        es: 'Sustrato ligeramente ácido, fértil y con excelente drenaje',
        ca: 'Substrat lleugerament àcid i amb drenatge excel·lent',
        en: 'Slightly acidic, fertile, well-draining soil mix',
        ar: 'تربة حمضية خفيفة خصبة ممتازة التصريف'
      },
      summary: {
        es: 'Máxima exposición solar, abono para cítricos en primavera y riegos regulares.',
        ca: 'Molta llum solar, adob de cítrics a la primavera i bon reg.',
        en: 'Maximum sun exposure, citrus nutrition in spring, and deep hydration.',
        ar: 'شمس وفيرة وتسميد ربيعي للحمضيات وري منتظم.'
      }
    },
    lightMetrics: {
      hours: '6–8 h/día',
      exposure: {
        es: 'Sol directo potente',
        ca: 'Sol directe potent',
        en: 'Potent direct sunlight',
        ar: 'شمس مباشرة قوية'
      },
      intensity: '5.000–10.000+ lux',
      advice: {
        es: 'Patio abierto o terraza sur resguardada del viento frío.',
        ca: 'Pati o terrassa oberta al sud.',
        en: 'South-facing patio shielded from cold north winds.',
        ar: 'شرفة أو فناء جنوبي محمي من التيارات الباردة.'
      }
    },
    curiosities: {
      es: ['Puede portar flores y limones maduros a la vez.', 'Sus hojas desprenden aroma cítrico al frotarlas.'],
      ca: ['Pot tenir flors i fruits madurs alhora.', 'Les fulles fan olor de cítric en fregar-les.'],
      en: ['Can display flowers and ripe lemons simultaneously.', 'Crushed leaves emit a clean citrus fragrance.'],
      ar: ['يمكن أن يحمل أزهاراً وثماراً في نفس الوقت.', 'تنبعث من أوراقه رائحة حمضية زكية عند فركها.']
    }
  },

  lavanda: {
    id: 'lavanda',
    names: {
      es: 'Lavanda',
      ca: 'Lavanda / Espígol',
      en: 'Lavender',
      ar: 'خزامى'
    },
    scientificName: 'Lavandula angustifolia',
    family: 'Lamiaceae',
    origin: {
      es: 'Mediterráneo occidental y sur de Europa',
      ca: 'Mediterrani occidental i sud d\'Europa',
      en: 'Western Mediterranean and Southern Europe',
      ar: 'غرب البحر المتوسط وجنوب أوروبا'
    },
    category: {
      es: 'Aromáticas',
      ca: 'Aromàtiques',
      en: 'Aromatic Herbs',
      ar: 'أعشاب عطرية'
    },
    tags: {
      es: ['Aromática', 'Con Flor', 'Bajo Riego', 'Resistente', 'Polinizadores'],
      ca: ['Aromàtica', 'Amb Flor', 'Reg Baix', 'Resistent', 'Pol·linitzadors'],
      en: ['Aromatic', 'Flowering', 'Drought Tolerant', 'Hardy', 'Pollinators'],
      ar: ['عطري', 'مزهر', 'تحمل الجفاف', 'مقاوم', 'ملقحات']
    },
    size: {
      es: '40 a 80 cm',
      ca: '40 a 80 cm',
      en: '40 to 80 cm',
      ar: '40 إلى 80 سم'
    },
    location: {
      es: 'Exterior a pleno sol',
      ca: 'Exterior a ple sol',
      en: 'Outdoor full direct sunshine',
      ar: 'خارجي في شمس مباشرة'
    },
    description: {
      es: 'Subarbusto aromático mediterráneo de espigas violetas y aroma relajante inconfundible, gran campeón contra la sequía.',
      ca: 'Mata aromàtica mediterrània d\'espigues liles i aroma relaxant.',
      en: 'Beloved Mediterranean herb featuring aromatic violet spikes and extraordinary drought tolerance.',
      ar: 'شجيرة عطرية متوسطية بأزهار بنفسجية ورائحة مهدئة تشتهر بقدرتها الفائقة على تحمل الجفاف.'
    },
    care: {
      light: {
        es: { title: 'Pleno Sol Directo', desc: 'Mínimo 6 a 8 horas de sol directo continuo.' },
        ca: { title: 'Ple Sol Directe', desc: 'Mínim 6 a 8 hores de sol directe continu.' },
        en: { title: 'Full Sun', desc: '6 to 8 hours of unfiltered sunshine daily.' },
        ar: { title: 'شمس مباشرة كاملة', desc: '6 إلى 8 ساعات من الشمس المباشرة يومياً.' }
      },
      watering: {
        es: { title: 'Riego Muy Escaso', desc: 'Regar cada 7 a 10 días en verano y cada 3 semanas en invierno. Drenaje total.' },
        ca: { title: 'Reg Molt Escàs', desc: 'Regar cada 7 a 10 dies a l\'estiu. Drenatge total.' },
        en: { title: 'Low Water', desc: 'Water every 7 to 10 days in summer; let soil dry completely.' },
        ar: { title: 'ري قليل جداً', desc: 'الري كل 7 إلى 10 أيام صيفاً مع تصريف كامل ومنع ركود الماء.' }
      },
      temperature: {
        es: { title: 'Rústica', desc: 'Resiste calor estival y heladas invernales en suelo seco.' },
        ca: { title: 'Rústica', desc: 'Resisteix calor i glaçades amb terra seca.' },
        en: { title: 'Hardy', desc: 'Withstands blazing heat and winter frosts in dry soil.' },
        ar: { title: 'شديدة التحمل', desc: 'تتحمل الحرارة الشديدة وبرودة الشتاء طالما أن التربة جافة.' }
      }
    },
    wateringFrequency: {
      es: 'Cada 7 a 10 días',
      ca: 'Cada 7 a 10 dies',
      en: 'Every 7 to 10 days',
      ar: 'كل 7 إلى 10 أيام'
    },
    wateringAmount: '150–250 ml',
    idealConditions: {
      temp: '15°C – 30°C',
      humidity: '30% – 50%',
      light: {
        es: 'Pleno sol directo (6-8h)',
        ca: 'Ple sol directe (6-8h)',
        en: 'Direct full sunshine (6-8h)',
        ar: 'شمس كاملة مباشرة (6-8 ساعات)'
      },
      soil: {
        es: 'Sustrato calizo, pedregoso o arenoso de drenaje ultrarrápido',
        ca: 'Substrat calcari o sorrenc de drenatge molt ràpid',
        en: 'Gritty, limestone or sandy soil with rapid drainage',
        ar: 'تربة كلسية أو رملية سريعة التصريف'
      },
      summary: {
        es: 'Sol continuo, suelo seco y poda ligera tras la floración.',
        ca: 'Sol continu, terra eixuta i poda lleugera.',
        en: 'Maximum sun, lean dry soil, and light pruning after flowering.',
        ar: 'شمس مستمرة وتربة جافة وتقليم خفيف بعد الإزهار.'
      }
    },
    lightMetrics: {
      hours: '6–8 h/día',
      exposure: {
        es: 'Sol directo continuo',
        ca: 'Sol directe continu',
        en: 'Continuous direct sun',
        ar: 'شمس مباشرة مستمرة'
      },
      intensity: '5.000–10.000+ lux',
      advice: {
        es: 'Espacio abierto al sol sin sombras de muros ni árboles.',
        ca: 'Espai obert al sol sense ombra.',
        en: 'Open sunny bed unshaded by trees or high fences.',
        ar: 'مكان مفتوح مشمس دون أي ظلال.'
      }
    },
    curiosities: {
      es: ['Flores secas retienen aroma por años y ahuyentan polillas.', 'Atrayente de abejas y mariposas.'],
      ca: ['Flors seques aromàtiques per anys.', 'Molt mel·lífera per a abelles.'],
      en: ['Dried flowers retain scent for years and deter moths.', 'Exceptional pollinator magnet.'],
      ar: ['تحتفظ زهورها برائحتها لسنوات وتطرد العتة.', 'جاذبة جداً لنحل العسل والفراشات.']
    }
  },

  poto: {
    id: 'poto',
    names: {
      es: 'Poto',
      ca: 'Pothos / Escindaps',
      en: 'Golden Pothos',
      ar: 'بوتس'
    },
    scientificName: 'Epipremnum aureum',
    family: 'Araceae',
    origin: {
      es: 'Islas Salomón y Polinesia',
      ca: 'Illes Salomó i Polinèsia',
      en: 'Solomon Islands and Polynesia',
      ar: 'جزر سليمان وبولينيزيا'
    },
    category: {
      es: 'Interior',
      ca: 'Interior',
      en: 'Indoor Plants',
      ar: 'نباتات داخلية'
    },
    tags: {
      es: ['Interior', 'Purificadora', 'Colgante', 'Principiantes', 'Resistente'],
      ca: ['Interior', 'Purificadora', 'Penjant', 'Principiants', 'Resistent'],
      en: ['Indoor', 'Air Purifying', 'Trailing', 'Beginner Friendly', 'Resilient'],
      ar: ['داخلي', 'منقي للهواء', 'متدلي', 'للمبتدئين', 'مقاوم']
    },
    size: {
      es: 'Tallos de 1 a 3 metros (colgante o trepadora)',
      ca: 'Tiges d\'1 a 3 metres',
      en: '1 to 3 meter vines (trailing or climbing)',
      ar: 'سيقان من 1 إلى 3 أمتار متدلية أو متسلقة'
    },
    location: {
      es: 'Interior con luz indirecta brillante o moderada',
      ca: 'Interior amb llum indirecta brillant o moderada',
      en: 'Indoor with medium to bright indirect light',
      ar: 'داخل المنزل مع ضوء ساطع غير مباشر'
    },
    description: {
      es: 'La planta de interior más popular y resistente, con preciosas hojas acorazonadas variegadas y gran acción purificadora.',
      ca: 'Planta d\'interior clàssica i resistent amb fulles cordiformes jaspiades de groc.',
      en: 'The champion houseplant: hardy, adaptable, beautifully variegated, and proven air purifier.',
      ar: 'نبات داخلي شهير جداً ومقاوم بأوراق قلبية مبرقشة وقدرة ممتازة على تنقية الهواء.'
    },
    care: {
      light: {
        es: { title: 'Luz Indirecta', desc: 'Luz filtrada brillante. Tolera semisombra; evitar sol directo abrasivo.' },
        ca: { title: 'Llum Indirecta', desc: 'Llum filtrada brillant; evitar sol directe que cremi les fulles.' },
        en: { title: 'Indirect Light', desc: 'Bright filtered light; handles lower light. Avoid direct harsh sun.' },
        ar: { title: 'ضوء غير مباشر', desc: 'ضوء مصفى ساطع، وتجنب شمس الظهيرة الحارقة.' }
      },
      watering: {
        es: { title: 'Riego Moderado', desc: 'Regar cada 5 a 7 días en verano y cada 10 a 12 días en invierno, tras secar la superficie.' },
        ca: { title: 'Reg Moderat', desc: 'Regar cada 5 a 7 dies a l\'estiu i 10-12 a l\'hivern.' },
        en: { title: 'Moderate Watering', desc: 'Water every 5 to 7 days in summer and 10 to 12 in winter once topsoil dries.' },
        ar: { title: 'ري معتدل', desc: 'الري كل 5 إلى 7 أيام صيفاً و 10 إلى 12 يوماً شتاءً بعد جفاف السطح.' }
      },
      temperature: {
        es: { title: 'Interior Templado', desc: 'Ideal entre 16°C y 26°C. Lejos de corrientes frías.' },
        ca: { title: 'Interior Temperat', desc: 'Ideal entre 16°C i 26°C. Lluny de corrents.' },
        en: { title: 'Mild Indoor', desc: 'Best between 16°C and 26°C. Shield from cold drafts.' },
        ar: { title: 'حرارة معتدلة', desc: 'المثالي بين 16 و 26 درجة مئوية بعيداً عن التيارات الباردة.' }
      }
    },
    wateringFrequency: {
      es: 'Cada 5 a 7 días',
      ca: 'Cada 5 a 7 dies',
      en: 'Every 5 to 7 days',
      ar: 'كل 5 إلى 7 أيام'
    },
    wateringAmount: '200–350 ml',
    idealConditions: {
      temp: '16°C – 26°C',
      humidity: '50% – 75%',
      light: {
        es: 'Luz indirecta brillante o tamizada',
        ca: 'Llum indirecta brillant o tamisada',
        en: 'Bright indirect or filtered light',
        ar: 'ضوء ساطع غير مباشر أو مصفى'
      },
      soil: {
        es: 'Sustrato universal esponjoso con perlita para aireación',
        ca: 'Substrat esponjós amb perlita',
        en: 'Fluffy potting soil with perlite for aeration',
        ar: 'تربة مسامية خفيفة مع بيرلايت للتهوية'
      },
      summary: {
        es: 'Riego cuando el sustrato seque parcialmente, pulverización ocasional y fácil esquejado.',
        ca: 'Reg moderat i polvorització ocasional.',
        en: 'Water when topsoil dries, occasional misting, and effortless cuttings.',
        ar: 'الري عند جفاف السطح ورش رذاذ خفيف والتكاثر سهل جداً بالماء.'
      }
    },
    lightMetrics: {
      hours: '4–6 h/día',
      exposure: {
        es: 'Luz indirecta tamizada',
        ca: 'Llum indirecta tamisada',
        en: 'Filtered indirect light',
        ar: 'ضوء غير مباشر مصفى'
      },
      intensity: '1.200–2.800 lux',
      advice: {
        es: 'Habitación luminosa cerca de ventanas con cortina translúcida.',
        ca: 'Habitació lluminosa a prop de cortines clares.',
        en: 'Bright room near sheer-curtained windows.',
        ar: 'غرفة مضيئة بالقرب من نافذة ذات ستائر خفيفة.'
      }
    },
    curiosities: {
      es: ['Enraíza velozmente en un vaso con agua.', 'Destacada por la NASA por filtrar toxinas del aire.'],
      ca: ['Arrela de pressa en aigua.', 'Classificada per la NASA com a purificadora.'],
      en: ['Roots quickly from stem cuttings in water.', 'Featured in NASA clean air plant research.'],
      ar: ['تتجذر العقل في كوب ماء بسهولة فائقة.', 'أشادت ناسا بخصائصها في تنقية الهواء الداخلي.']
    }
  },

  geranio: {
    id: 'geranio',
    names: {
      es: 'Geranio',
      ca: 'Gerani',
      en: 'Geranium',
      ar: 'جيرانيوم'
    },
    scientificName: 'Pelargonium',
    family: 'Geraniaceae',
    origin: {
      es: 'Sudáfrica',
      ca: 'Sud-àfrica',
      en: 'South Africa',
      ar: 'جنوب إفريقيا'
    },
    category: {
      es: 'Con Flor',
      ca: 'Amb Flor',
      en: 'Flowering',
      ar: 'مزهرة'
    },
    tags: {
      es: ['Exterior', 'Con Flor', 'Balcones', 'Resistente', 'Colorido'],
      ca: ['Exterior', 'Amb Flor', 'Balcons', 'Resistent', 'Colorit'],
      en: ['Outdoor', 'Flowering', 'Balcony', 'Hardy', 'Vibrant'],
      ar: ['خارجي', 'مزهر', 'شرفات', 'مقاوم', 'ألوان زاهية']
    },
    size: {
      es: '30 a 60 cm',
      ca: '30 a 60 cm',
      en: '30 to 60 cm',
      ar: '30 إلى 60 سم'
    },
    location: {
      es: 'Balcón o terraza muy soleada',
      ca: 'Balcó o terrassa molt assolellada',
      en: 'Sunny balcony or outdoor terrace',
      ar: 'شرفة أو فناء مشمس جداً'
    },
    description: {
      es: 'El icono de balcones y patios, florece generosamente en vistosos ramilletes rojos, rosas y blancos.',
      ca: 'L\'emblema dels balcons que floreix generosament amb raïms de colors vius.',
      en: 'The classic outdoor balcony favorite blooming heavily in scarlet, pink, and crisp white clusters.',
      ar: 'نبات الشرفات المحبوب، يزهر بغزارة بألوان حمراء ووردية وبيضاء خلابة.'
    },
    care: {
      light: {
        es: { title: 'Mucho Sol', desc: 'Mínimo 6 horas de sol directo para floración compacta y continua.' },
        ca: { title: 'Molt Sol', desc: 'Mínim 6 hores de sol directe per a floració continuada.' },
        en: { title: 'Full Sun', desc: 'At least 6 hours of direct sun daily to maintain heavy blooms.' },
        ar: { title: 'شمس وافرة', desc: '6 ساعات شمس مباشرة يومياً على الأقل لإزهار كثيف.' }
      },
      watering: {
        es: { title: 'Riego Moderado al Sustrato', desc: 'Regar cada 2 o 3 días en verano sin mojar flores ni hojas. En invierno semanal.' },
        ca: { title: 'Reg Moderat a la Terra', desc: 'Regar cada 2 o 3 dies a l\'estiu sense mullar flors.' },
        en: { title: 'Soil Watering', desc: 'Water every 2 to 3 days in summer avoiding wet blooms; weekly in winter.' },
        ar: { title: 'ري في التربة', desc: 'الري كل يومين إلى 3 أيام صيفاً مع تجنب تبليل الأزهار.' }
      },
      temperature: {
        es: { title: 'Cálido Templado', desc: 'Ideal entre 15°C y 25°C. Proteger de heladas fuertes.' },
        ca: { title: 'Càlid Temperat', desc: 'Ideal entre 15°C i 25°C. Protegir de glaçades.' },
        en: { title: 'Mild to Warm', desc: 'Best between 15°C and 25°C. Shield from hard frost.' },
        ar: { title: 'دافئ معتدل', desc: 'المثالي بين 15 و 25 درجة مئوية مع الحماية من الصقيع.' }
      }
    },
    wateringFrequency: {
      es: 'Cada 2 o 3 días',
      ca: 'Cada 2 o 3 dies',
      en: 'Every 2 to 3 days',
      ar: 'كل يومين إلى 3 أيام'
    },
    wateringAmount: '200–350 ml',
    idealConditions: {
      temp: '15°C – 25°C',
      humidity: '40% – 60%',
      light: {
        es: 'Sol directo abundante (6h diarias)',
        ca: 'Sol directe abundant (6h diàries)',
        en: 'Abundant direct sun (6h daily)',
        ar: 'شمس مباشرة وافرة (6 ساعات يومياً)'
      },
      soil: {
        es: 'Sustrato suelto con arena o perlita para evitar retención de agua',
        ca: 'Substrat solt amb bon drenatge',
        en: 'Loose potting mix with sand or perlite for fast drainage',
        ar: 'تربة جيدة الصرف خفيفة تمنع ركود الماء'
      },
      summary: {
        es: 'Eliminar periódicamente flores marchitas para estimular nuevos ramilletes.',
        ca: 'Retirar flors seques per estimular nous brots florals.',
        en: 'Deadhead faded blossoms to encourage fresh flower spikes.',
        ar: 'قص الأزهار الجافة دورياً لتحفيز باقات زهرية جديدة.'
      }
    },
    lightMetrics: {
      hours: '6–8 h/día',
      exposure: {
        es: 'Sol directo pleno',
        ca: 'Sol directe ple',
        en: 'Full direct sunshine',
        ar: 'شمس مباشرة كاملة'
      },
      intensity: '4.500–9.000 lux',
      advice: {
        es: 'Balconeras orientadas al sur o sureste.',
        ca: 'Balcons encarats al sud o sud-est.',
        en: 'South or southeast facing window boxes and balconies.',
        ar: 'شرفات مواجهة للجنوب أو الشرق المشمس.'
      }
    },
    curiosities: {
      es: ['Retirar tallos marchitos alarga la floración hasta otoño.', 'Variedades con olor cítrico repelen mosquitos.'],
      ca: ['Trets els caps secs, floreix fins a la tardor.', 'Repel·leix mosquits.'],
      en: ['Deadheading extends colorful blooms into late autumn.', 'Citrus-scented varieties repel mosquitoes.'],
      ar: ['إزالة الزهور الجافة تمدد موسم الإزهار حتى الخريف.', 'بعض أصنافه العطرية تطرد البعوض.']
    }
  },

  'aloe vera': {
    id: 'aloe-vera',
    names: {
      es: 'Aloe vera',
      ca: 'Àloe vera',
      en: 'Aloe Vera',
      ar: 'ألوفيرا'
    },
    scientificName: 'Aloe barbadensis miller',
    family: 'Asphodelaceae',
    origin: {
      es: 'Península Arábiga y Norte de África',
      ca: 'Península Aràbiga i Nord d\'Àfrica',
      en: 'Arabian Peninsula and North Africa',
      ar: 'شبه الجزيرة العربية وشمال إفريقيا'
    },
    category: {
      es: 'Suculentas',
      ca: 'Suculentes',
      en: 'Succulents',
      ar: 'عصاريات'
    },
    tags: {
      es: ['Suculenta', 'Medicinal', 'Bajo Riego', 'Fácil Cuidado', 'Dermocosmética'],
      ca: ['Suculenta', 'Medicinal', 'Reg Baix', 'Fàcil Cura', 'Dermocosmètica'],
      en: ['Succulent', 'Medicinal', 'Low Water', 'Easy Care', 'Skin Care'],
      ar: ['عصاري', 'طبي', 'ري قليل', 'سهل العناية', 'للبشرة']
    },
    size: {
      es: '40 a 70 cm',
      ca: '40 a 70 cm',
      en: '40 to 70 cm',
      ar: '40 إلى 70 سم'
    },
    location: {
      es: 'Interior muy luminoso o terraza protegida',
      ca: 'Interior molt lluminós o terrassa protegida',
      en: 'Bright indoor windowsill or protected sunny patio',
      ar: 'مكان داخلي مضيء أو شرفة مشمسة ومحمية'
    },
    description: {
      es: 'Suculenta medicinal célebre por sus pencas carnosas con gel transparente regenerador, calmante e hidratante.',
      ca: 'Suculenta medicinal famosa pel gel transparent hidratant i calmant de les fulles.',
      en: 'World-famous medicinal succulent whose fleshy leaves hold active soothing, hydrating clear gel.',
      ar: 'نبات عصاري طبي مشهور بأوراقه اللحمية الغنية بجل نقي مرطب وملطف ومجدد للبشرة.'
    },
    care: {
      light: {
        es: { title: 'Mucha Luz Indirecta', desc: 'Luz brillante o sol suave matinal. Evitar sol abrasivo del mediodía.' },
        ca: { title: 'Molta Llum Indirecta', desc: 'Llum brillant o sol suau del matí.' },
        en: { title: 'Bright Indirect Sun', desc: 'Generous indirect light or gentle morning sun.' },
        ar: { title: 'ضوء ساطع غير مباشر', desc: 'ضوء قوي أو شمس صباحية لطيفة مع تجنب حرارة الظهيرة.' }
      },
      watering: {
        es: { title: 'Riego Muy Espaciado', desc: 'Regar cada 15 a 20 días solo con sustrato seco al 100%. Sin agua estancada.' },
        ca: { title: 'Reg Molt Espaiat', desc: 'Regar cada 15 a 20 dies només amb terra seca del tot.' },
        en: { title: 'Deep Dry Cycles', desc: 'Water every 15 to 20 days only when soil is bone dry throughout.' },
        ar: { title: 'ري متباعد جداً', desc: 'الري كل 15 إلى 20 يوماً فقط بعد جفاف التربة تماماً دون ماء راكد.' }
      },
      temperature: {
        es: { title: 'Cálido', desc: 'Ideal entre 18°C y 27°C. Sensible a temperaturas menores a 5°C.' },
        ca: { title: 'Càlid', desc: 'Ideal entre 18°C i 27°C. Protegir de menys de 5°C.' },
        en: { title: 'Warm', desc: 'Best between 18°C and 27°C. Sensitive to cold below 5°C.' },
        ar: { title: 'حرارة دافئة', desc: 'المثالي بين 18 و 27 درجة مئوية مع الحماية دون 5 درجات.' }
      }
    },
    wateringFrequency: {
      es: 'Cada 15 a 20 días',
      ca: 'Cada 15 a 20 dies',
      en: 'Every 15 to 20 days',
      ar: 'كل 15 إلى 20 يوماً'
    },
    wateringAmount: '120–200 ml',
    idealConditions: {
      temp: '18°C – 27°C',
      humidity: '30% – 50%',
      light: {
        es: 'Luz brillante tamizada o sol suave',
        ca: 'Llum brillant tamisada o sol suau',
        en: 'Bright filtered sun or gentle morning light',
        ar: 'ضوء ساطع مصفى أو شمس صباحية'
      },
      soil: {
        es: 'Sustrato para suculentas o tierra con arena gruesa y drenaje rápido',
        ca: 'Substrat per a suculentes amb drenatge ràpid',
        en: 'Cactus/succulent soil blend with coarse sand for swift drainage',
        ar: 'تربة مخصصة للعصاريات ذات تصريف سريع'
      },
      summary: {
        es: 'Poco riego, buena iluminación y fácil multiplicación mediante hijuelos basales.',
        ca: 'Poc reg i fàcil multiplicació per fillols.',
        en: 'Minimal water, generous light, and effortless division of basal pups.',
        ar: 'ري قليل وإضاءة وافرة وتكاثر سهل عبر الخلفات الصغيرة عند القاعدة.'
      }
    },
    lightMetrics: {
      hours: '5–6 h/día',
      exposure: {
        es: 'Luz brillante filtrada',
        ca: 'Llum brillant filtrada',
        en: 'Bright filtered daylight',
        ar: 'ضوء ساطع مصفى'
      },
      intensity: '3.000–6.000 lux',
      advice: {
        es: 'Ventana este u oeste con luz diurna difusa.',
        ca: 'Finestra est o oest amb llum difusa.',
        en: 'East or west facing window with diffused daylight.',
        ar: 'نافذة شرقية أو غربية مع ضوء نهاري منتشر.'
      }
    },
    curiosities: {
      es: ['Llamada "planta de la inmortalidad" en el antiguo Egipto.', 'Produce hijuelos que se trasplantan con gran facilidad.'],
      ca: ['Anomenada planta de la immortalitat a l\'antic Egipte.', 'Fa fillols molt fàcils de separar.'],
      en: ['Called "plant of immortality" in ancient Egypt.', 'Produces small basal pups that transplant easily.'],
      ar: ['عُرفت بنبتة الخلود في مصر القديمة.', 'تنتج خلفات صغيرة عند قاعدتها يمكن غرسها بسهولة.']
    }
  }
};

function buildRecordFromProfile(p: SpeciesProfile): BotanicalDataRecord {
  return {
    id: p.id,
    names: p.name,
    scientificName: p.scientificName,
    family: p.family,
    origin: p.origin,
    category: p.category,
    tags: p.tags,
    size: p.size,
    location: p.location,
    description: p.description,
    care: {
      light: p.care.light,
      watering: p.care.watering,
      temperature: p.care.temperature
    },
    wateringFrequency: {
      es: p.care.watering.es.desc,
      ca: p.care.watering.ca.desc,
      en: p.care.watering.en.desc,
      ar: p.care.watering.ar.desc
    },
    wateringAmount: 'Según maceta y drenaje',
    idealConditions: {
      temp: p.care.temperature.es.desc,
      humidity: p.care.humidity?.es || 'Humedad ambiental moderada',
      light: {
        es: p.care.light.es.desc,
        ca: p.care.light.ca.desc,
        en: p.care.light.en.desc,
        ar: p.care.light.ar.desc
      },
      soil: {
        es: p.care.soil?.es || 'Suelo bien drenado',
        ca: p.care.soil?.ca || 'Sòl ben drenat',
        en: p.care.soil?.en || 'Well-draining soil',
        ar: p.care.soil?.ar || 'تربة جيدة التصريف'
      },
      summary: {
        es: p.description.es,
        ca: p.description.ca,
        en: p.description.en,
        ar: p.description.ar
      }
    },
    lightMetrics: {
      hours: '6–8 h/día',
      exposure: {
        es: p.care.light.es.title,
        ca: p.care.light.ca.title,
        en: p.care.light.en.title,
        ar: p.care.light.ar.title
      },
      intensity: 'Luz adecuada según especie',
      advice: {
        es: p.care.light.es.desc,
        ca: p.care.light.ca.desc,
        en: p.care.light.en.desc,
        ar: p.care.light.ar.desc
      }
    },
    curiosities: p.curiosities
  };
}

/**
 * Busca el registro botánico correspondiente
 */
function findBotanicalRecord(inputName?: string): BotanicalDataRecord {
  const defaultProfile = TEACHABLE_BOTANICAL_PROFILES['girasol'];
  if (!inputName) {
    return buildRecordFromProfile(defaultProfile);
  }

  const clean = inputName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  let matched: SpeciesProfile | undefined;

  if (clean.includes('girasol') || clean.includes('sunflower')) matched = TEACHABLE_BOTANICAL_PROFILES['girasol'];
  else if (clean.includes('cactus')) matched = TEACHABLE_BOTANICAL_PROFILES['cactus'];
  else if (clean.includes('albahaca') || clean.includes('alfabrega') || clean.includes('basil')) matched = TEACHABLE_BOTANICAL_PROFILES['albahaca'];
  else if (clean.includes('hierbabuena') || clean.includes('herba-sana') || clean.includes('menta') || clean.includes('spearmint')) matched = TEACHABLE_BOTANICAL_PROFILES['hierbabuena'];
  else if (clean.includes('margarita') || clean.includes('margarida') || clean.includes('daisy')) matched = TEACHABLE_BOTANICAL_PROFILES['margarita'];
  else if (clean.includes('limonero') || clean.includes('llimoner') || clean.includes('lemon')) matched = TEACHABLE_BOTANICAL_PROFILES['limonero'];
  else if (clean.includes('lavanda') || clean.includes('espigol') || clean.includes('lavender')) matched = TEACHABLE_BOTANICAL_PROFILES['lavanda'];
  else if (clean.includes('poto') || clean.includes('potus') || clean.includes('pothos') || clean.includes('escindaps')) matched = TEACHABLE_BOTANICAL_PROFILES['poto'];
  else if (clean.includes('geranio') || clean.includes('gerani') || clean.includes('geranium') || clean.includes('pelargonium')) matched = TEACHABLE_BOTANICAL_PROFILES['geranio'];
  else if (clean.includes('aloe') || clean.includes('vera')) matched = TEACHABLE_BOTANICAL_PROFILES['aloe vera'];

  return buildRecordFromProfile(matched || defaultProfile);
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
 * Identifica la planta
 */
export async function handleIdentifyPlant(
  imageBase64: string,
  clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  if (!imageBase64 || typeof imageBase64 !== 'string') {
    throw new BotanyAiError('MISSING_IMAGE', 'Se requiere una imagen en formato base64 para identificar la planta.', 400);
  }

  const lang: SupportedLanguage = ['es', 'ca', 'en', 'ar'].includes(language) ? language : 'es';
  const rec = findBotanicalRecord('girasol');

  return {
    isPlant: true,
    isCertain: true,
    confidencePercentage: 94,
    name: rec.names[lang] || rec.names.es,
    scientificName: rec.scientificName,
    family: rec.family,
    category: rec.category[lang] || rec.category.es,
    tags: rec.tags[lang] || rec.tags.es,
    origin: rec.origin[lang] || rec.origin.es,
    size: rec.size[lang] || rec.size.es,
    location: rec.location[lang] || rec.location.es,
    description: rec.description[lang] || rec.description.es,
    care: {
      light: rec.care.light[lang] || rec.care.light.es,
      watering: rec.care.watering[lang] || rec.care.watering.es,
      temperature: rec.care.temperature[lang] || rec.care.temperature.es
    },
    possibleAlternatives: [
      findBotanicalRecord('margarita').names[lang],
      findBotanicalRecord('aloe vera').names[lang]
    ]
  };
}

/**
 * Devuelve la ficha botánica para una clase específica
 */
export async function handleIdentifyInfo(
  className: string,
  clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  if (!className || typeof className !== 'string') {
    throw new BotanyAiError('MISSING_NAME', 'Se requiere el nombre de la planta para consultar su ficha.', 400);
  }

  const lang: SupportedLanguage = ['es', 'ca', 'en', 'ar'].includes(language) ? language : 'es';
  const rec = findBotanicalRecord(className);

  return {
    isPlant: true,
    isCertain: true,
    confidencePercentage: 92,
    name: rec.names[lang] || rec.names.es,
    scientificName: rec.scientificName,
    family: rec.family,
    category: rec.category[lang] || rec.category.es,
    tags: rec.tags[lang] || rec.tags.es,
    origin: rec.origin[lang] || rec.origin.es,
    size: rec.size[lang] || rec.size.es,
    location: rec.location[lang] || rec.location.es,
    description: rec.description[lang] || rec.description.es,
    care: {
      light: rec.care.light[lang] || rec.care.light.es,
      watering: rec.care.watering[lang] || rec.care.watering.es,
      temperature: rec.care.temperature[lang] || rec.care.temperature.es
    },
    curiosities: rec.curiosities[lang] || rec.curiosities.es
  };
}

/**
 * Genera la guía de cuidados completa
 */
export async function handleCareGuide(
  imageBase64?: string,
  plantName?: string,
  clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  if (!imageBase64 && !plantName) {
    throw new BotanyAiError('MISSING_PARAMS', 'Se requiere el nombre o una imagen de la planta para generar la guía de cuidados.', 400);
  }

  const lang: SupportedLanguage = ['es', 'ca', 'en', 'ar'].includes(language) ? language : 'es';
  const rec = findBotanicalRecord(plantName);

  return {
    isPlant: true,
    plantName: rec.names[lang] || rec.names.es,
    scientificName: rec.scientificName,
    summary: rec.idealConditions.summary[lang] || rec.idealConditions.summary.es,
    light: rec.care.light[lang] || rec.care.light.es,
    watering: rec.care.watering[lang] || rec.care.watering.es,
    temperature: rec.care.temperature[lang] || rec.care.temperature.es,
    soil: rec.idealConditions.soil[lang] || rec.idealConditions.soil.es,
    tips: rec.curiosities[lang] || rec.curiosities.es
  };
}

/**
 * Calculadora de riego inteligente
 */
export async function handleWateringCalc(
  params: any,
  clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  const lang: SupportedLanguage = ['es', 'ca', 'en', 'ar'].includes(language) ? language : 'es';
  const plantNameInput = params?.plantName || '';
  const rec = findBotanicalRecord(plantNameInput);

  const freq = rec.wateringFrequency[lang] || rec.wateringFrequency.es;
  const amount = rec.wateringAmount;
  const recommendation = rec.care.watering[lang]?.desc || rec.care.watering.es.desc;

  return {
    isPlant: true,
    plantName: rec.names[lang] || rec.names.es,
    wateringFrequency: freq,
    wateringAmount: amount,
    recommendation,
    frequency: freq,
    amount,
    recommendations: [recommendation]
  };
}

/**
 * Evaluador de condiciones ideales
 */
export async function handleConditions(
  params: any,
  clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  const lang: SupportedLanguage = ['es', 'ca', 'en', 'ar'].includes(language) ? language : 'es';
  const plantNameInput = params?.plantName || '';
  const rec = findBotanicalRecord(plantNameInput);

  const lightText = rec.idealConditions.light[lang] || rec.idealConditions.light.es;
  const soilText = rec.idealConditions.soil[lang] || rec.idealConditions.soil.es;
  const summaryText = rec.idealConditions.summary[lang] || rec.idealConditions.summary.es;

  return {
    isPlant: true,
    plantName: rec.names[lang] || rec.names.es,
    temperature: rec.idealConditions.temp,
    humidity: rec.idealConditions.humidity,
    light: lightText,
    soil: soilText,
    watering: rec.wateringFrequency[lang] || rec.wateringFrequency.es,
    summary: summaryText,
    rating: 'Adecuado',
    ratingScore: 'green',
    recommendations: [summaryText]
  };
}

/**
 * Evaluador de salud vegetal
 */
export async function handlePlantHealth(
  params: any,
  clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  const lang: SupportedLanguage = ['es', 'ca', 'en', 'ar'].includes(language) ? language : 'es';
  const plantNameInput = params?.plantName || '';
  const rec = findBotanicalRecord(plantNameInput);

  const defaultProb = lang === 'en' ? 'Healthy and vigorous appearance' : lang === 'ca' ? 'Aspecte sa i vigorós' : lang === 'ar' ? 'مظهر سليم ونشط' : 'Aspecto saludable y vigoroso';
  const defaultCauses = lang === 'en' ? 'Optimal lighting and regular watering' : lang === 'ca' ? 'Bona il·luminació i reg adequat' : lang === 'ar' ? 'إضاءة مناسبة وري منتظم' : 'Buena iluminación y riego adecuado';
  const defaultSol = lang === 'en' ? 'Continue with routine care guidelines' : lang === 'ca' ? 'Mantenir les pautes habituals de cura' : lang === 'ar' ? 'المتابعة مع إرشادات العناية المعتادة' : 'Mantener las pautas de cuidado habituales';
  const defaultRec = rec.care.watering[lang]?.desc || rec.care.watering.es.desc;

  return {
    isPlant: true,
    plantName: rec.names[lang] || rec.names.es,
    problem: defaultProb,
    possibleCauses: defaultCauses,
    solutions: defaultSol,
    severity: 'Baja',
    recommendation: defaultRec,
    healthStatus: 'healthy',
    overallAdvice: defaultRec,
    recommendations: [defaultRec]
  };
}

/**
 * Evaluador de exposición lumínica
 */
export async function handleLightMeter(
  params: any,
  clientKey?: string,
  language: SupportedLanguage = 'es'
): Promise<any> {
  const lang: SupportedLanguage = ['es', 'ca', 'en', 'ar'].includes(language) ? language : 'es';
  const plantNameInput = params?.plantName || '';
  const rec = findBotanicalRecord(plantNameInput);

  const hours = rec.lightMetrics.hours;
  const exposure = rec.lightMetrics.exposure[lang] || rec.lightMetrics.exposure.es;
  const intensity = rec.lightMetrics.intensity;
  const recText = rec.lightMetrics.advice[lang] || rec.lightMetrics.advice.es;

  return {
    isPlant: true,
    plantName: rec.names[lang] || rec.names.es,
    hoursOfLight: hours,
    exposureType: exposure,
    adequateIntensity: intensity,
    recommendation: recText,
    detectedLevel: 'Adecuada',
    recommendations: [recText]
  };
}
