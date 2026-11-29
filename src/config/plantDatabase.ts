import { PlantInfo, LanguageCode } from '../types';

/**
 * =========================================================================
 * 🌿 GREENLENS - BASE DE CONOCIMIENTO BOTÁNICO Y TEACHABLE MACHINE
 * =========================================================================
 * Base de datos estructurada con las 10 especies botánicas correspondientes
 * a las clases oficiales del modelo Google Teachable Machine:
 * 1. Girasol (Helianthus annuus)
 * 2. Cactus (Cactaceae)
 * 3. Albahaca (Ocimum basilicum)
 * 4. Hierbabuena (Mentha spicata)
 * 5. Margarita (Bellis perennis)
 * 6. Limonero (Citrus × limon)
 * 7. Lavanda (Lavandula angustifolia)
 * 8. Poto (Epipremnum aureum)
 * 9. Geranio (Pelargonium)
 * 10. Aloe vera (Aloe vera)
 */

export const EXPLORE_CATEGORIES = [
  { id: 'all', name: 'Todos', icon: 'auto_awesome' },
  { id: 'interior', name: 'Interior', icon: 'home' },
  { id: 'suculentas', name: 'Suculentas', icon: 'nature' },
  { id: 'arboles', name: 'Árboles', icon: 'park' },
  { id: 'flores', name: 'Con Flor', icon: 'local_florist' },
  { id: 'aromaticas', name: 'Aromáticas', icon: 'eco' },
  { id: 'otros', name: 'Otras Especies', icon: 'category' }
];

export interface OfficialBotanicalRecord {
  name: string;
  scientificName: string;
  family: string;
  description: string;
  care: {
    water: string;
    light: string;
    temperature: string;
    humidity: string;
    soil: string;
  };
  toxicity: string;
  commonUses: string;
  curiosities: string;
}

/**
 * Registro oficial de las 10 clases de Google Teachable Machine para GreenLens.
 */
export const OFFICIAL_TEACHABLE_PLANTS_DATA: OfficialBotanicalRecord[] = [
  {
    name: 'Girasol',
    scientificName: 'Helianthus annuus',
    family: 'Asteraceae',
    description: 'Planta herbácea anual originaria de América del Norte. Destaca por su gran inflorescencia amarilla y su capacidad de orientar las hojas jóvenes y la inflorescencia hacia el sol durante determinadas etapas de su desarrollo.',
    care: {
      water: 'Necesita riegos regulares, especialmente durante el crecimiento y la floración. Mantener el suelo ligeramente húmedo sin provocar encharcamientos.',
      light: 'Necesita exposición solar directa y abundante. Se desarrolla mejor con unas 6-8 horas de sol al día.',
      temperature: 'Prefiere temperaturas templadas y cálidas, aproximadamente entre 18 y 30 °C. Es sensible a las heladas.',
      humidity: 'Tolera diferentes niveles de humedad ambiental. Es importante evitar el exceso de humedad en el suelo.',
      soil: 'Suelo fértil, profundo y bien drenado, preferiblemente rico en materia orgánica.'
    },
    toxicity: 'No se considera una planta tóxica para perros y gatos. Las semillas son comestibles para las personas cuando están preparadas adecuadamente.',
    commonUses: 'Planta ornamental, producción de semillas comestibles y obtención de aceite de girasol.',
    curiosities: 'Los girasoles jóvenes pueden presentar heliotropismo, siguiendo el movimiento del sol durante el día.'
  },
  {
    name: 'Cactus',
    scientificName: 'Cactaceae',
    family: 'Cactaceae',
    description: 'Grupo de plantas suculentas originarias principalmente del continente americano. Sus tallos suelen almacenar agua y muchas especies presentan espinas que sustituyen funcionalmente a las hojas.',
    care: {
      water: 'Regar abundantemente pero con poca frecuencia, dejando que el sustrato se seque completamente antes del siguiente riego. Reducir considerablemente el riego durante el invierno.',
      light: 'La mayoría necesita mucha luz y algunas especies toleran el sol directo. La exposición debe adaptarse a la especie concreta.',
      temperature: 'Muchas especies se desarrollan bien entre 18 y 30 °C. La resistencia al frío varía mucho según el cactus.',
      humidity: 'Generalmente prefieren ambientes secos o con humedad moderada y buena ventilación.',
      soil: 'Sustrato mineral muy drenante, específico para cactus, con arena gruesa, piedra pómez o perlita.'
    },
    toxicity: 'La toxicidad depende de la especie. Algunos cactus presentan espinas que pueden causar lesiones; no se debe asumir que todos son seguros para mascotas.',
    commonUses: 'Plantas ornamentales, colecciones botánicas y jardinería de bajo consumo de agua.',
    curiosities: 'Los cactus pueden almacenar grandes cantidades de agua en sus tejidos para sobrevivir a periodos prolongados de sequía.'
  },
  {
    name: 'Albahaca',
    scientificName: 'Ocimum basilicum',
    family: 'Lamiaceae',
    description: 'Planta herbácea aromática originaria de regiones tropicales de Asia. Presenta hojas verdes y fragantes, tallos ramificados y pequeñas flores que pueden ser blancas o rosadas.',
    care: {
      water: 'Necesita riego regular para mantener el sustrato ligeramente húmedo. Evitar tanto la sequedad prolongada como el encharcamiento.',
      light: 'Prefiere lugares muy luminosos con aproximadamente 5-6 horas de sol al día. En zonas muy calurosas agradece protección durante las horas de máxima intensidad.',
      temperature: 'Se desarrolla mejor entre 18 y 30 °C. Es sensible al frío y no tolera las heladas.',
      humidity: 'Prefiere humedad ambiental moderada y buena circulación del aire.',
      soil: 'Sustrato fértil, ligero y bien drenado, enriquecido con materia orgánica.'
    },
    toxicity: 'La albahaca culinaria se considera generalmente segura para perros y gatos en pequeñas cantidades. No debe confundirse con otras especies de plantas aromáticas.',
    commonUses: 'Condimento culinario, especialmente en platos mediterráneos, salsas, ensaladas e infusiones.',
    curiosities: 'La albahaca pertenece a la misma familia botánica que la menta, la lavanda y el romero.'
  },
  {
    name: 'Hierbabuena',
    scientificName: 'Mentha spicata',
    family: 'Lamiaceae',
    description: 'Planta herbácea perenne y aromática conocida por sus hojas verdes y su característico aroma fresco. Se extiende mediante tallos subterráneos y puede formar grupos densos.',
    care: {
      water: 'Necesita riego frecuente, especialmente durante los meses cálidos. Mantener el sustrato ligeramente húmedo, sin encharcarlo.',
      light: 'Prefiere luz abundante y tolera semisombra. En climas calurosos conviene protegerla del sol más intenso.',
      temperature: 'Crece bien aproximadamente entre 15 y 25 °C. Puede tolerar temperaturas inferiores, aunque su crecimiento disminuye.',
      humidity: 'Agradece una humedad ambiental moderada o relativamente alta.',
      soil: 'Sustrato fértil, fresco y rico en materia orgánica, con buen drenaje.'
    },
    toxicity: 'La hierbabuena no debe considerarse automáticamente segura para mascotas. La ingestión de cantidades importantes puede provocar molestias digestivas.',
    commonUses: 'Uso culinario, preparación de bebidas, aromatización de alimentos y cultivo ornamental.',
    curiosities: 'Se propaga con facilidad mediante sus tallos subterráneos, por lo que puede ocupar rápidamente el espacio disponible.'
  },
  {
    name: 'Margarita',
    scientificName: 'Bellis perennis',
    family: 'Asteraceae',
    description: 'Pequeña planta herbácea perenne originaria de Europa. Presenta hojas agrupadas cerca del suelo y flores con un centro amarillo rodeado de pétalos blancos o rosados.',
    care: {
      water: 'Necesita riegos regulares para mantener el sustrato ligeramente húmedo. Evitar que permanezca encharcado.',
      light: 'Prefiere lugares soleados o con semisombra luminosa.',
      temperature: 'Se desarrolla especialmente bien en climas templados y frescos, aproximadamente entre 10 y 22 °C.',
      humidity: 'Tolera la humedad ambiental habitual de los jardines y prefiere suelos que no permanezcan saturados de agua.',
      soil: 'Suelo fértil, fresco y bien drenado, con cierta cantidad de materia orgánica.'
    },
    toxicity: 'No debe considerarse una planta comestible ni completamente inocua para mascotas. La ingestión puede provocar molestias y conviene evitarla.',
    commonUses: 'Jardinería ornamental, céspedes floridos, borduras y decoración de jardines.',
    curiosities: 'Lo que parece una única flor es en realidad una inflorescencia formada por numerosas flores diminutas.'
  },
  {
    name: 'Limonero',
    scientificName: 'Citrus × limon',
    family: 'Rutaceae',
    description: 'Árbol frutal perenne de origen asiático, cultivado ampliamente en regiones mediterráneas. Tiene hojas verdes aromáticas, flores blancas y frutos amarillos ricos en ácido cítrico.',
    care: {
      water: 'Necesita riego regular, especialmente durante la floración y la formación de frutos. Dejar secar ligeramente la superficie del sustrato entre riegos y evitar el encharcamiento.',
      light: 'Necesita mucha luz y preferiblemente sol directo durante unas 6-8 horas diarias.',
      temperature: 'Prefiere temperaturas aproximadas de 15 a 30 °C. Es sensible a las heladas, especialmente cuando se cultiva en maceta.',
      humidity: 'Tolera la humedad ambiental moderada. Es importante mantener una buena ventilación.',
      soil: 'Sustrato fértil, ligeramente ácido o neutro y con excelente drenaje.'
    },
    toxicity: 'Los aceites esenciales de hojas y piel pueden resultar irritantes o tóxicos para perros y gatos, especialmente en cantidades importantes. Los frutos también pueden provocar molestias digestivas.',
    commonUses: 'Producción de limones, gastronomía, elaboración de bebidas, jardinería y cultivo ornamental.',
    curiosities: 'En condiciones adecuadas, un limonero puede producir flores y frutos en diferentes etapas del año.'
  },
  {
    name: 'Lavanda',
    scientificName: 'Lavandula angustifolia',
    family: 'Lamiaceae',
    description: 'Arbusto aromático perenne originario de la región mediterránea. Presenta hojas estrechas de color verde grisáceo y flores violetas agrupadas en espigas.',
    care: {
      water: 'Necesita poca agua una vez establecida. Regar cuando el sustrato esté seco y reducir el riego durante los meses fríos.',
      light: 'Necesita sol directo y abundante, preferiblemente unas 6-8 horas diarias.',
      temperature: 'Prefiere temperaturas templadas y soporta bien el calor moderado. Muchas variedades toleran el frío, aunque la resistencia depende de las condiciones de cultivo.',
      humidity: 'Prefiere ambientes secos o con humedad moderada. La humedad excesiva favorece los problemas de hongos.',
      soil: 'Sustrato ligero, preferiblemente calcáreo o neutro, con excelente drenaje.'
    },
    toxicity: 'La lavanda puede provocar molestias digestivas si se ingiere en cantidades importantes. Su aceite esencial concentrado requiere especial precaución con las mascotas.',
    commonUses: 'Jardinería ornamental, perfumería, producción de aceites esenciales y elaboración de productos aromáticos.',
    curiosities: 'Sus flores atraen abejas y otros insectos polinizadores, por lo que resulta beneficiosa para la biodiversidad del jardín.'
  },
  {
    name: 'Poto',
    scientificName: 'Epipremnum aureum',
    family: 'Araceae',
    description: 'Planta tropical trepadora originaria de las islas del Pacífico occidental. Destaca por sus hojas verdes, a menudo variegadas de amarillo o blanco, y por su capacidad de crecer como planta colgante o trepadora.',
    care: {
      water: 'Regar cuando la parte superior del sustrato esté seca. Necesita menos agua durante el invierno y no tolera el encharcamiento.',
      light: 'Prefiere luz indirecta brillante, aunque tolera condiciones de luz media. La falta de luz puede reducir la variegación.',
      temperature: 'Se desarrolla bien aproximadamente entre 18 y 29 °C. Evitar temperaturas inferiores a 10-12 °C.',
      humidity: 'Prefiere humedad ambiental moderada, aunque puede adaptarse a ambientes interiores habituales.',
      soil: 'Sustrato universal aireado y bien drenado, con perlita o materiales que faciliten la circulación del aire.'
    },
    toxicity: 'Tóxico para perros y gatos por sus cristales insolubles de oxalato cálcico. Su ingestión puede causar irritación oral y molestias.',
    commonUses: 'Decoración de interiores, cultivo en macetas colgantes y formación de paredes vegetales.',
    curiosities: 'En su hábitat natural puede desarrollar tallos trepadores muy largos y hojas mucho mayores que las habituales en interiores.'
  },
  {
    name: 'Geranio',
    scientificName: 'Pelargonium',
    family: 'Geraniaceae',
    description: 'Grupo de plantas ornamentales originarias principalmente del sur de África. Muchas variedades presentan hojas aromáticas y flores de colores vivos, como rojo, rosa, blanco y violeta.',
    care: {
      water: 'Regar de forma moderada, dejando que la superficie del sustrato se seque entre riegos. Evitar el agua acumulada en el plato.',
      light: 'Prefiere lugares luminosos y soleados. En zonas muy cálidas puede agradecer algo de sombra durante las horas centrales.',
      temperature: 'Crece bien aproximadamente entre 15 y 25 °C. Es sensible a las heladas.',
      humidity: 'Prefiere humedad ambiental moderada y buena ventilación.',
      soil: 'Sustrato universal fértil, ligero y con buen drenaje.'
    },
    toxicity: 'Algunas especies de Pelargonium pueden resultar tóxicas para perros y gatos si se ingieren, provocando molestias digestivas.',
    commonUses: 'Jardinería ornamental, decoración de balcones, terrazas y jardines.',
    curiosities: 'Existen numerosas variedades de geranios, con diferencias importantes en la forma de las hojas, el aroma y el color de las flores.'
  },
  {
    name: 'Aloe vera',
    scientificName: 'Aloe vera',
    family: 'Asphodelaceae',
    description: 'Planta suculenta perenne originaria de la península arábiga. Presenta hojas carnosas dispuestas en roseta, con bordes dentados y un interior gelatinoso.',
    care: {
      water: 'Regar de forma escasa. Esperar a que el sustrato se seque completamente antes de volver a regar. Reducir considerablemente el riego durante el invierno.',
      light: 'Necesita mucha luz natural y puede adaptarse al sol directo si se acostumbra gradualmente. Evitar cambios bruscos de exposición.',
      temperature: 'Prefiere temperaturas aproximadas de 18 a 27 °C. Es sensible a las heladas y al frío prolongado.',
      humidity: 'Prefiere ambientes secos o con humedad ambiental moderada.',
      soil: 'Sustrato específico para cactus y suculentas, con abundante material mineral y drenaje excelente.'
    },
    toxicity: 'La capa amarillenta situada bajo la piel contiene aloína y puede ser tóxica si se ingiere. También puede resultar tóxica para perros y gatos.',
    commonUses: 'Planta ornamental y fuente de ingredientes utilizados en productos cosméticos. No debe recomendarse su ingestión como tratamiento medicinal.',
    curiosities: 'Sus hojas almacenan agua en forma de gel, una adaptación que le permite sobrevivir en ambientes áridos.'
  }
];

export interface CareGuideMultiLangEntry {
  light: { requirement: string; placement: string };
  watering: { frequency: string; amount: string; tips: string };
  temperature: { ideal: string; min?: string; max?: string };
  humidity: { percentage: string; advice: string };
  soil: { type: string; drainage: string };
  fertilizer: { frequency: string; type: string };
  pruning: { season: string; technique: string };
  seasonalAdvice: { spring: string; summer: string; autumn: string; winter: string };
  commonIssues: string[];
  precautions: string;
}

export interface SpeciesCareToolsProfile {
  lightMeter: Record<
    LanguageCode,
    {
      hoursOfLight: string;
      exposureType: string;
      adequateIntensity: string;
      recommendation: string;
    }
  >;
  wateringCalc: Record<
    LanguageCode,
    {
      wateringFrequency: string;
      wateringAmount: string;
      recommendation: string;
    }
  >;
  idealConditions: Record<
    LanguageCode,
    {
      temperature: string;
      humidity: string;
      light: string;
      soil: string;
      watering: string;
      summary: string;
    }
  >;
  careGuide: Record<LanguageCode, CareGuideMultiLangEntry>;
}

export interface SpeciesProfile {
  id: string;
  name: Record<LanguageCode, string>;
  scientificName: string;
  family: string;
  origin: Record<LanguageCode, string>;
  naturalHabitat?: Record<LanguageCode, string>;
  category: Record<LanguageCode, string>;
  tags: Record<LanguageCode, string[]>;
  plantType?: Record<LanguageCode, string>;
  lifeCycle?: Record<LanguageCode, string>;
  size: Record<LanguageCode, string>;
  location: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  care: {
    light: Record<LanguageCode, { title: string; desc: string }>;
    watering: Record<LanguageCode, { title: string; desc: string }>;
    temperature: Record<LanguageCode, { title: string; desc: string }>;
    humidity?: Record<LanguageCode, string>;
    soil?: Record<LanguageCode, string>;
  };
  characteristics: {
    approximateHeight?: Record<LanguageCode, string>;
    leafColor?: Record<LanguageCode, string>;
    leafType: Record<LanguageCode, string>;
    flowerColor?: Record<LanguageCode, string>;
    plantingSeason?: Record<LanguageCode, string>;
  };
  toxicity?: {
    isToxicToPets: boolean;
    isToxicToHumans?: boolean;
    details: Record<LanguageCode, string>;
  };
  commonUses?: Record<LanguageCode, string>;
  curiosities: Record<LanguageCode, string[]>;
  careTools?: SpeciesCareToolsProfile;
}

export const TEACHABLE_BOTANICAL_PROFILES: Record<string, SpeciesProfile> = {
  girasol: {
    id: 'girasol',
    name: {
      es: 'Girasol',
      ca: 'Gira-sol',
      en: 'Sunflower',
      ar: 'دوار الشمس'
    },
    scientificName: 'Helianthus annuus',
    family: 'Asteraceae',
    origin: {
      es: 'Originario de América del Norte, donde crece en praderas, terrenos abiertos y zonas soleadas.',
      ca: "Originari d'Amèrica del Nord, on creix en praderies, terrenys oberts i zones assolellades.",
      en: 'Native to North America, where it grows in grasslands, open fields and sunny areas.',
      ar: 'موطنه الأصلي أمريكا الشمالية، وينمو في المروج والأراضي المفتوحة والمناطق المشمسة.'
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
    plantType: {
      es: 'Herbácea.',
      ca: 'Herbàcia.',
      en: 'Herbaceous plant.',
      ar: 'نبات عشبي.'
    },
    lifeCycle: {
      es: 'Anual.',
      ca: 'Anual.',
      en: 'Annual.',
      ar: 'حولي.'
    },
    size: {
      es: 'Entre 1 y 3 metros, dependiendo de la variedad.',
      ca: 'Entre 1 i 3 metres, segons la varietat.',
      en: '1-3 metres, depending on the variety.',
      ar: 'من متر إلى 3 أمتار حسب الصنف.'
    },
    location: {
      es: 'Exterior a pleno sol',
      ca: 'Exterior a ple sol',
      en: 'Outdoor in full sun',
      ar: 'خارجي في شمس كاملة'
    },
    description: {
      es: 'El girasol es una planta herbácea anual conocida por sus grandes flores amarillas y su característico centro oscuro. Sus tallos son robustos, sus hojas grandes y ásperas, y sus flores pueden orientarse hacia el sol durante las primeras etapas de desarrollo. Produce semillas comestibles ricas en nutrientes.',
      ca: 'El gira-sol és una planta herbàcia anual coneguda per les seves grans flors grogues i el seu centre fosc característic. Té tiges robustes, fulles grans i aspres, i les flors joves poden orientar-se cap al sol. Produeix llavors comestibles riques en nutrients.',
      en: 'The sunflower is an annual herbaceous plant known for its large yellow flower heads and distinctive dark center. It has sturdy stems and large, rough leaves. Young plants can orient themselves towards sunlight. It produces nutritious edible seeds.',
      ar: 'دوار الشمس نبات عشبي حولي يتميز بأزهاره الصفراء الكبيرة ومركزها الداكن. يمتلك سيقانًا قوية وأوراقًا كبيرة وخشنة، ويمكن للنباتات الصغيرة أن تتجه نحو ضوء الشمس. ينتج بذورًا صالحة للأكل وغنية بالعناصر الغذائية.'
    },
    care: {
      light: {
        es: {
          title: 'Luz Solar Directa',
          desc: 'Necesita abundante luz solar directa, preferiblemente entre 6 y 8 horas diarias.'
        },
        ca: {
          title: 'Llum Solar Directa',
          desc: 'Necessita molta llum solar directa, preferiblement entre 6 i 8 hores diàries.'
        },
        en: {
          title: 'Direct Sun',
          desc: 'Requires abundant direct sunlight, preferably 6-8 hours daily.'
        },
        ar: {
          title: 'الضوء المباشر',
          desc: 'يحتاج إلى ضوء الشمس المباشر والوفير، ويفضل من 6 إلى 8 ساعات يوميًا.'
        }
      },
      watering: {
        es: {
          title: 'Riego Regular',
          desc: 'Requiere riegos regulares, especialmente durante el crecimiento y la floración. Mantener el suelo ligeramente húmedo sin encharcarlo.'
        },
        ca: {
          title: 'Reg Regular',
          desc: 'Necessita regs regulars, especialment durant el creixement i la floració. Cal mantenir el sòl lleugerament humit sense entollar-lo.'
        },
        en: {
          title: 'Regular Watering',
          desc: 'Needs regular watering, especially during growth and flowering. Keep the soil slightly moist without waterlogging.'
        },
        ar: {
          title: 'ري منتظم',
          desc: 'يحتاج إلى ري منتظم، خاصة أثناء النمو والإزهار. يجب الحفاظ على رطوبة التربة قليلًا دون إغراقها بالماء.'
        }
      },
      temperature: {
        es: {
          title: 'Templada a Cálida',
          desc: 'Crece mejor entre 18 y 30 °C. Es sensible a las heladas.'
        },
        ca: {
          title: 'Temperada a Càlida',
          desc: 'Creix millor entre 18 i 30 °C. És sensible a les gelades.'
        },
        en: {
          title: 'Warm Temperature',
          desc: 'Grows best between 18 and 30 °C. Sensitive to frost.'
        },
        ar: {
          title: 'درجة حرارة دافئة',
          desc: 'ينمو بشكل أفضل بين 18 و30 درجة مئوية، وهو حساس للصقيع.'
        }
      },
      humidity: {
        es: 'Moderada, entre el 40 % y el 60 %.',
        ca: 'Moderada, entre el 40 % i el 60 %.',
        en: 'Moderate, between 40% and 60%.',
        ar: 'معتدلة، بين 40% و60%.'
      },
      soil: {
        es: 'Fértil, profundo, rico en materia orgánica y bien drenado.',
        ca: 'Fèrtil, profund, ric en matèria orgànica i ben drenat.',
        en: 'Fertile, deep, organic-rich and well-drained soil.',
        ar: 'تربة خصبة وعميقة وغنية بالمواد العضوية وجيدة التصريف.'
      }
    },
    characteristics: {
      approximateHeight: {
        es: 'Entre 1 y 3 metros, dependiendo de la variedad.',
        ca: 'Entre 1 i 3 metres, segons la varietat.',
        en: '1-3 metres, depending on the variety.',
        ar: 'من متر إلى 3 أمتار حسب الصنف.'
      },
      leafColor: {
        es: 'Verde.',
        ca: 'Verd.',
        en: 'Green.',
        ar: 'أخضر.'
      },
      leafType: {
        es: 'Grandes, ovaladas, ásperas y con bordes dentados.',
        ca: 'Grans, ovalades, aspres i amb vores dentades.',
        en: 'Large, oval, rough leaves with toothed edges.',
        ar: 'كبيرة وبيضاوية وخشنة وذات حواف مسننة.'
      },
      plantingSeason: {
        es: 'Primavera, después de las últimas heladas.',
        ca: 'Primavera, després de les últimes gelades.',
        en: 'Spring, after the last frost.',
        ar: 'الربيع بعد انتهاء الصقيع.'
      }
    },
    toxicity: {
      isToxicToPets: false,
      isToxicToHumans: false,
      details: {
        es: 'Humanos: Generalmente segura. Sus semillas son comestibles cuando están correctamente preparadas. Mascotas: Generalmente no tóxica para perros y gatos, aunque una ingestión excesiva puede provocar molestias digestivas.',
        ca: 'Humans: Generalment és segura. Les llavors són comestibles quan estan preparades correctament. Mascotes: Generalment no és tòxica per als gossos i gats, tot i que una ingestió excessiva pot provocar molèsties digestives.',
        en: 'Humans: Generally safe. Its seeds are edible when properly prepared. Pets: Generally non-toxic to dogs and cats, although excessive ingestion may cause digestive discomfort.',
        ar: 'البشر: آمن عمومًا، ويمكن تناول بذوره بعد تحضيرها بطريقة مناسبة. الحيوانات الأليفة: غير سام عادةً للكلاب والقطط، لكن تناوله بكميات كبيرة قد يسبب اضطرابات هضمية.'
      }
    },
    curiosities: {
      es: ['Sus flores pueden orientarse hacia el sol durante las primeras etapas de desarrollo.'],
      ca: ['Les flors joves poden orientar-se cap al sol.'],
      en: ['Young plants can orient themselves towards sunlight.'],
      ar: ['يمكن للنباتات الصغيرة أن تتجه نحو ضوء الشمس.']
    },
    careTools: {
      lightMeter: {
        es: {
          hoursOfLight: '6-8 horas al día.',
          exposureType: 'Luz solar directa y abundante.',
          adequateIntensity: 'Alta, aproximadamente 20.000-50.000 lux.',
          recommendation: 'Colócalo en un jardín o terraza muy soleada, preferiblemente en una zona abierta donde reciba luz durante prácticamente todo el día.'
        },
        ca: {
          hoursOfLight: '6-8 hores al dia.',
          exposureType: 'Llum solar directa i abundant.',
          adequateIntensity: 'Alta, aproximadament 20.000-50.000 lux.',
          recommendation: "Col·loca'l en un jardí o terrassa molt assolellada, preferiblement en una zona oberta on rebi llum durant pràcticament tot el dia."
        },
        en: {
          hoursOfLight: '6-8 hours daily.',
          exposureType: 'Abundant direct sunlight.',
          adequateIntensity: 'High, approximately 20,000-50,000 lux.',
          recommendation: 'Place it in a sunny garden or terrace, preferably in an open area where it receives sunlight throughout most of the day.'
        },
        ar: {
          hoursOfLight: '6-8 ساعات يوميًا.',
          exposureType: 'ضوء الشمس المباشر والوفير.',
          adequateIntensity: 'عالية، حوالي 20,000-50,000 لوكس.',
          recommendation: 'ضعه في حديقة أو شرفة مشمسة، ويفضل في مكان مفتوح يتعرض لأشعة الشمس معظم ساعات النهار.'
        }
      },
      wateringCalc: {
        es: {
          wateringFrequency: 'Cada 2-4 días durante el crecimiento, dependiendo del clima y del suelo.',
          wateringAmount: 'Aproximadamente 300-700 ml por planta joven, ajustando según el tamaño y las condiciones del terreno.',
          recommendation: 'Proporciona agua suficiente para humedecer la zona de las raíces. Evita mojar constantemente las hojas y provocar encharcamientos.'
        },
        ca: {
          wateringFrequency: 'Cada 2-4 dies durant el creixement, segons el clima i el sòl.',
          wateringAmount: 'Aproximadament 300-700 ml per planta jove, ajustant-la segons la mida i les condicions del terreny.',
          recommendation: 'Proporciona aigua suficient per humitejar la zona de les arrels. Evita els entollaments.'
        },
        en: {
          wateringFrequency: 'Every 2-4 days during active growth, depending on climate and soil conditions.',
          wateringAmount: 'Approximately 300-700 ml per young plant, adjusted to its size and growing conditions.',
          recommendation: 'Provide enough water to moisten the root zone. Avoid constantly wet leaves and waterlogged soil.'
        },
        ar: {
          wateringFrequency: 'كل 2-4 أيام خلال فترة النمو، حسب المناخ والتربة.',
          wateringAmount: 'حوالي 300-700 مل للنبات الصغير، مع تعديل الكمية حسب الحجم وظروف الزراعة.',
          recommendation: 'وفر كمية كافية لترطيب منطقة الجذور، وتجنب تشبع التربة بالماء باستمرار.'
        }
      },
      idealConditions: {
        es: {
          temperature: '18-30 °C.',
          humidity: '40-60 %.',
          light: 'Sol directo durante varias horas.',
          soil: 'Fértil, profundo, rico en materia orgánica y bien drenado.',
          watering: 'Regular, manteniendo cierta humedad sin provocar encharcamientos.',
          summary: 'Colócalo en un jardín o terraza muy soleada, preferiblemente en una zona abierta donde reciba luz durante prácticamente todo el día.'
        },
        ca: {
          temperature: '18-30 °C.',
          humidity: '40-60 %.',
          light: 'Sol directe durant diverses hores.',
          soil: 'Fèrtil, profund, ric en matèria orgànica i ben drenat.',
          watering: 'Regular, mantenint una certa humitat sense provocar entollaments.',
          summary: "Col·loca'l en un jardí o terrassa molt assolellada, preferiblement en una zona oberta on rebi llum durant pràcticament tot el dia."
        },
        en: {
          temperature: '18-30 °C.',
          humidity: '40-60%.',
          light: 'Direct sunlight for several hours.',
          soil: 'Fertile, deep, organic-rich and well-drained soil.',
          watering: 'Regular watering, maintaining slight moisture without waterlogging.',
          summary: 'Place it in a sunny garden or terrace, preferably in an open area where it receives sunlight throughout most of the day.'
        },
        ar: {
          temperature: '18-30 درجة مئوية.',
          humidity: '40-60%.',
          light: 'أشعة الشمس المباشرة لعدة ساعات.',
          soil: 'تربة خصبة وعميقة وغنية بالمواد العضوية وجيدة التصريف.',
          watering: 'ري منتظم مع الحفاظ على رطوبة خفيفة دون تجمع المياه.',
          summary: 'ضعه في حديقة أو شرفة مشمسة، ويفضل في مكان مفتوح يتعرض لأشعة الشمس معظم ساعات النهار.'
        }
      },
      careGuide: {
        es: {
          light: {
            requirement: 'Sol directo y abundante.',
            placement: 'Colócalo en un jardín o terraza muy soleada, preferiblemente en una zona abierta donde reciba luz durante prácticamente todo el día.'
          },
          watering: {
            frequency: 'Riega cada 2-4 días durante los periodos cálidos, aumentando la frecuencia si el suelo se seca rápidamente.',
            amount: 'Proporciona agua suficiente para humedecer la zona de las raíces.',
            tips: 'Evita mojar constantemente las hojas y provocar encharcamientos.'
          },
          temperature: {
            ideal: '18-30 °C.',
            min: 'Mínimo: 5 °C — Máximo: 38 °C. Las heladas y el frío prolongado perjudican su crecimiento.'
          },
          humidity: {
            percentage: 'Moderada, entre el 40 % y el 60 %.',
            advice: 'Mantén una ventilación adecuada y evita el exceso de humedad en el suelo, especialmente durante periodos de lluvias frecuentes.'
          },
          soil: {
            type: 'Prefiere suelos profundos, fértiles y ricos en materia orgánica, con nutrientes suficientes para desarrollar tallos robustos.',
            drainage: 'Necesita un drenaje eficiente que permita evacuar el agua sobrante y evite la acumulación de humedad alrededor de las raíces.'
          },
          fertilizer: {
            frequency: 'Abona durante el crecimiento activo cada 4-6 semanas si el suelo necesita nutrientes adicionales.',
            type: 'Utiliza fertilizante equilibrado, moderado en nitrógeno y con suficiente fósforo y potasio.'
          },
          pruning: {
            season: 'No necesita poda habitual. Retira flores marchitas y tallos secos al finalizar el ciclo.',
            technique: 'Utiliza tijeras limpias para eliminar partes deterioradas. Conserva las flores si deseas recoger semillas.'
          },
          seasonalAdvice: {
            spring: 'Siembra después de las heladas, elige una ubicación soleada y mantén la tierra ligeramente húmeda durante la germinación.',
            summer: 'Vigila la humedad del suelo, especialmente durante las olas de calor, y proporciona agua regularmente durante la floración.',
            autumn: 'Recoge las semillas cuando el capítulo floral esté seco y conserva algunas para futuras siembras.',
            winter: 'Al ser anual, normalmente completa su ciclo. Retira los restos secos y prepara el terreno para la siguiente temporada.'
          },
          commonIssues: [
            '¿Por qué se inclina? Puede orientarse hacia la luz o inclinarse por el peso de la flor.',
            '¿Por qué amarillean las hojas? Puede deberse al exceso de agua o a una carencia de nutrientes.',
            '¿Por qué no florece? Puede necesitar más luz solar o encontrarse todavía en crecimiento.',
            '¿Por qué se marchita? El calor extremo o la falta de agua pueden provocar marchitamiento.'
          ],
          precautions: 'Humanos: Generalmente segura. Sus semillas son comestibles cuando están correctamente preparadas. Mascotas: Generalmente no tóxica para perros y gatos, aunque una ingestión excesiva puede provocar molestias digestivas.'
        },
        ca: {
          light: {
            requirement: 'Sol directe i abundant.',
            placement: "Col·loca'l en un jardí o terrassa molt assolellada, preferiblement en una zona oberta on rebi llum durant pràcticament tot el dia."
          },
          watering: {
            frequency: "Rega cada 2-4 dies durant els períodes càlids, augmentant la freqüència si el sòl s'asseca ràpidament.",
            amount: 'Proporciona aigua suficient per humitejar la zona de les arrels.',
            tips: 'Evita els entollaments.'
          },
          temperature: {
            ideal: '18-30 °C.',
            min: 'Mínim: 5 °C — Màxim: 38 °C. Les gelades i el fred prolongat perjudiquen el creixement.'
          },
          humidity: {
            percentage: 'Moderada, entre el 40 % i el 60 %.',
            advice: "Mantén una ventilació adequada i evita l'excés d'humitat al sòl, especialment durant els períodes de pluges freqüents."
          },
          soil: {
            type: 'Prefereix sòls profunds, fèrtils i rics en matèria orgànica, amb nutrients suficients per desenvolupar tiges robustes.',
            drainage: "Necessita un drenatge eficient que permeti evacuar l'aigua sobrant i eviti l'acumulació d'humitat al voltant de les arrels."
          },
          fertilizer: {
            frequency: 'Adoba durant el creixement actiu cada 4-6 setmanes si el sòl necessita nutrients addicionals.',
            type: 'Utilitza fertilitzant equilibrat, moderat en nitrogen i amb prou fòsfor i potassi.'
          },
          pruning: {
            season: 'No necessita poda habitual. Retira les flors marcides i les tiges seques quan finalitzi el cicle.',
            technique: 'Utilitza tisores netes per eliminar les parts deteriorades. Conserva les flors si vols recollir llavors.'
          },
          seasonalAdvice: {
            spring: 'Sembra després de les gelades, tria una ubicació assolellada i mantén la terra lleugerament humida durant la germinació.',
            summer: 'Vigila la humitat del sòl, especialment durant les onades de calor, i proporciona aigua regularment durant la floració.',
            autumn: 'Recull les llavors quan el capítol floral estigui sec i en conserva algunes per a futures sembres.',
            winter: 'Com que és anual, normalment completa el seu cicle. Retira les restes seques i prepara el terreny per a la temporada següent.'
          },
          commonIssues: [
            "Per què s'inclina? Pot orientar-se cap a la llum o inclinar-se pel pes de la flor.",
            "Per què groguegen les fulles? Pot ser per excés d'aigua o per manca de nutrients.",
            'Per què no floreix? Pot necessitar més llum solar o encara estar creixent.',
            "Per què es marceix? La calor extrema o la falta d'aigua poden provocar marciment."
          ],
          precautions: 'Humans: Generalment és segura. Les llavors són comestibles quan estan preparades correctament. Mascotes: Generalment no és tòxica per als gossos i gats, tot i que una ingestió excessiva pot provocar molèsties digestives.'
        },
        en: {
          light: {
            requirement: 'Abundant direct sunlight.',
            placement: 'Place it in a sunny garden or terrace, preferably in an open area where it receives sunlight throughout most of the day.'
          },
          watering: {
            frequency: 'Water every 2-4 days during warm periods, increasing frequency if the soil dries out quickly.',
            amount: 'Provide enough water to moisten the root zone.',
            tips: 'Avoid constantly wet leaves and waterlogged soil.'
          },
          temperature: {
            ideal: '18-30 °C.',
            min: 'Minimum: 5 °C — Maximum: 38 °C. Frost and prolonged cold temperatures can damage growth.'
          },
          humidity: {
            percentage: 'Moderate, between 40% and 60%.',
            advice: 'Maintain good ventilation and avoid excessive soil moisture, especially during periods of frequent rainfall.'
          },
          soil: {
            type: 'Prefers deep, fertile soil rich in organic matter, with sufficient nutrients to support strong stem development.',
            drainage: 'Requires efficient drainage to remove excess water and prevent moisture from accumulating around the roots.'
          },
          fertilizer: {
            frequency: 'Feed during active growth every 4-6 weeks if the soil needs additional nutrients.',
            type: 'Use a balanced fertilizer with moderate nitrogen and sufficient phosphorus and potassium.'
          },
          pruning: {
            season: 'Regular pruning is unnecessary. Remove faded flower heads and dry stems when the life cycle ends.',
            technique: 'Use clean pruning shears to remove damaged parts. Keep flower heads if you want to collect seeds.'
          },
          seasonalAdvice: {
            spring: 'Sow after the last frost, choose a sunny location and keep the soil slightly moist during germination.',
            summer: 'Monitor soil moisture, especially during heatwaves, and water regularly while the plant is flowering.',
            autumn: 'Collect seeds once the flower head has dried and save some for future planting.',
            winter: 'As an annual plant, it usually completes its life cycle. Remove dry remains and prepare the soil for the next season.'
          },
          commonIssues: [
            'Why is it leaning? It may be following sunlight or bending under the weight of its flower head.',
            'Why are its leaves yellowing? Excess water or nutrient deficiencies may be responsible.',
            'Why is it not flowering? It may need more sunlight or may still be developing.',
            'Why is it wilting? Extreme heat or insufficient water can cause wilting.'
          ],
          precautions: 'Humans: Generally safe. Its seeds are edible when properly prepared. Pets: Generally non-toxic to dogs and cats, although excessive ingestion may cause digestive discomfort.'
        },
        ar: {
          light: {
            requirement: 'أشعة شمس مباشرة ووفيرة.',
            placement: 'ضعه في حديقة أو شرفة مشمسة، ويفضل في مكان مفتوح يتعرض لأشعة الشمس معظم ساعات النهار.'
          },
          watering: {
            frequency: 'اسقه كل 2-4 أيام خلال الفترات الدافئة، وزد التكرار إذا جفت التربة بسرعة.',
            amount: 'وفر كمية كافية لترطيب منطقة الجذور.',
            tips: 'وتجنب تشبع التربة بالماء باستمرار.'
          },
          temperature: {
            ideal: '18-30 درجة مئوية.',
            min: 'الحد الأدنى 5 درجات — الحد الأقصى 38 درجة. قد يؤدي الصقيع والبرد الطويل إلى إتلاف النبات.'
          },
          humidity: {
            percentage: 'معتدلة، بين 40% و60%.',
            advice: 'حافظ على تهوية جيدة وتجنب الرطوبة الزائدة في التربة، خاصة خلال فترات الأمطار المتكررة.'
          },
          soil: {
            type: 'يفضل التربة العميقة والخصبة والغنية بالمواد العضوية والعناصر الغذائية اللازمة لنمو السيقان القوية.',
            drainage: 'يحتاج إلى تصريف فعال يسمح بخروج المياه الزائدة ويمنع تراكم الرطوبة حول الجذور.'
          },
          fertilizer: {
            frequency: 'أضف السماد خلال فترة النمو النشط كل 4-6 أسابيع إذا احتاجت التربة إلى عناصر إضافية.',
            type: 'استخدم سمادًا متوازنًا يحتوي على النيتروجين والفوسفور والبوتاسيوم بنسب مناسبة.'
          },
          pruning: {
            season: 'لا يحتاج إلى تقليم منتظم. أزل الأزهار الذابلة والسيقان الجافة بعد انتهاء دورة حياته.',
            technique: 'استخدم مقصًا نظيفًا لإزالة الأجزاء التالفة، واحتفظ برؤوس الأزهار إذا كنت ترغب في جمع البذور.'
          },
          seasonalAdvice: {
            spring: 'ازرعه بعد انتهاء الصقيع، واختر مكانًا مشمسًا وحافظ على رطوبة التربة قليلًا أثناء الإنبات.',
            summer: 'راقب رطوبة التربة، خاصة أثناء موجات الحر، واسقه بانتظام خلال فترة الإزهار.',
            autumn: 'اجمع البذور عندما تجف الزهرة واحتفظ ببعضها للزراعة في الموسم القادم.',
            winter: 'يكمل النبات الحولي دورة حياته عادةً. أزل البقايا الجافة وجهز التربة للموسم التالي.'
          },
          commonIssues: [
            'لماذا يميل النبات؟ قد يتجه نحو الضوء أو ينحني بسبب وزن الزهرة.',
            'لماذا تصفر الأوراق؟ قد يكون السبب زيادة الماء أو نقص العناصر الغذائية.',
            'لماذا لا يزهر؟ قد يحتاج إلى مزيد من ضوء الشمس أو أنه لا يزال في مرحلة النمو.',
            'لماذا يذبل؟ قد تسبب الحرارة الشديدة أو قلة الماء ذبول النبات.'
          ],
          precautions: 'البشر: آمن عمومًا، ويمكن تناول بذوره بعد تحضيرها بطريقة مناسبة. الحيوانات الأليفة: غير سام عادةً للكلاب والقطط، لكن تناوله بكميات كبيرة قد يسبب اضطرابات هضمية.'
        }
      }
    }
  },

  cactus: {
    id: 'cactus',
    name: {
      es: 'Cactus',
      ca: 'Cactus',
      en: 'Cactus',
      ar: 'صبار'
    },
    scientificName: 'Cactaceae',
    family: 'Cactaceae',
    origin: {
      es: 'Originarios principalmente de América, especialmente de regiones áridas de México y Estados Unidos, como el desierto de Sonora.',
      ca: "Originaris principalment d'Amèrica, especialment de regions àrides de Mèxic i els Estats Units, com el desert de Sonora.",
      en: 'Deserts and arid regions of the Americas',
      ar: 'الصحاري والمناطق القاحلة في القارة الأمريكية'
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
    plantType: {
      es: 'Suculenta.',
      ca: 'Suculenta.',
      en: 'Succulent.',
      ar: 'عصاري.'
    },
    lifeCycle: {
      es: 'Perenne.',
      ca: 'Perenne.',
      en: 'Perennial.',
      ar: 'معمر.'
    },
    size: {
      es: 'Desde pocos centímetros hasta más de 12 metros, según la especie.',
      ca: "Des de pocs centímetres fins a més de 12 metres, segons l'espècie.",
      en: '10 cm to over 1 meter (species dependent)',
      ar: '10 سم إلى أكثر من متر حسب النوع'
    },
    location: {
      es: 'Interior muy iluminado o exterior soleado',
      ca: 'Interior molt il·luminat o exterior assolellat',
      en: 'Very bright indoor spot or sunny outdoor location',
      ar: 'مكان داخلي شديد الإضاءة أو خارجي مشمس'
    },
    description: {
      es: 'Los cactus son plantas suculentas adaptadas a ambientes secos. Almacenan agua en sus tallos carnosos y muchas especies presentan espinas en lugar de hojas. Su crecimiento suele ser lento y algunas variedades producen flores de colores muy llamativos.',
      ca: 'Els cactus són plantes suculentes adaptades als ambients secs. Emmagatzemen aigua a les tiges carnoses i moltes espècies presenten espines en lloc de fulles. El seu creixement sol ser lent i algunes varietats produeixen flors de colors molt vistosos.',
      en: 'A group of succulent plants native primarily to the Americas. Their stems store water, and many species bear protective spines replacing leaves.',
      ar: 'مجموعة من النباتات العصارية موطنها الأصلي القارة الأمريكية، تخزن الماء في سيقانها وتحمل أشواكاً واقية تحل محل الأوراق.'
    },
    care: {
      light: {
        es: {
          title: 'Luz Solar Directa',
          desc: 'Necesitan mucha luz. La exposición al sol directo depende de la especie y debe adaptarse progresivamente.'
        },
        ca: {
          title: 'Llum Solar Directa',
          desc: "Necessiten molta llum. L'exposició al sol directe depèn de l'espècie i s'ha d'adaptar progressivament."
        },
        en: {
          title: 'High Light & Direct Sun',
          desc: 'Most need high light and many tolerate direct sunshine adapted to the specific species.'
        },
        ar: {
          title: 'إضاءة قوية وشمس',
          desc: 'تحتاج أغلب أنواعه إلى إضاءة قوية مع شمس مباشرة مكيفة حسب النوع.'
        }
      },
      watering: {
        es: {
          title: 'Riego Escaso',
          desc: 'Regar únicamente cuando el sustrato esté completamente seco. Reducir el riego durante el invierno.'
        },
        ca: {
          title: 'Reg Escàs',
          desc: "Rega només quan el substrat estigui completament sec. Redueix el reg durant l'hivern."
        },
        en: {
          title: 'Deep but Infrequent',
          desc: 'Water thoroughly but infrequently, allowing soil to dry out completely between waterings. Reduce significantly during winter.'
        },
        ar: {
          title: 'ري عميق ومتباعد',
          desc: 'الري بعمق مع تباعد الفترات وترك التربة تجف تماماً بين الريات، وتقليله كثيراً في الشتاء.'
        }
      },
      temperature: {
        es: {
          title: 'Cálida',
          desc: 'Generalmente crecen bien entre 18 y 30 °C, aunque su resistencia al frío depende de la especie.'
        },
        ca: {
          title: 'Càlida',
          desc: "Generalment creixen bé entre 18 i 30 °C, tot i que la resistència al fred depèn de l'espècie."
        },
        en: {
          title: 'Warm Climate',
          desc: 'Many species thrive between 18 and 30 °C. Cold tolerance varies widely among species.'
        },
        ar: {
          title: 'مناخ دافئ',
          desc: 'تنمو معظم أنواعه بين 18 و 30 درجة مئوية مع تفاوت في تحمل البرودة.'
        }
      },
      humidity: {
        es: 'Baja, entre el 20 % y el 40 %.',
        ca: 'Baixa, entre el 20 % i el 40 %.',
        en: 'Generally prefer dry environments or moderate humidity with good ventilation.',
        ar: 'تفضل عموماً الأجواء الجافة أو المعتدلة الرطوبة مع تهوية ممتازة.'
      },
      soil: {
        es: 'Sustrato mineral, arenoso y muy bien drenado.',
        ca: 'Substrat mineral, sorrenc i molt ben drenat.',
        en: 'Highly draining mineral substrate formulated for cacti with coarse sand, pumice, or perlite.',
        ar: 'تربة معدنية عالية التصريف خاصة بالصبار مضاف إليها رمل خشن أو بيرلايت.'
      }
    },
    characteristics: {
      approximateHeight: {
        es: 'Desde pocos centímetros hasta más de 12 metros, según la especie.',
        ca: "Des de pocs centímetres fins a més de 12 metres, segons l'espècie.",
        en: '10 cm to over 1 meter (species dependent)',
        ar: '10 سم إلى أكثر من متر حسب النوع'
      },
      leafColor: {
        es: 'Generalmente no presentan hojas verdaderas; sus espinas pueden ser blancas, amarillas o marrones.',
        ca: 'Generalment no presenten fulles veritables; les espines poden ser blanques, grogues o marrons.',
        en: 'Spines white, yellow, or brown.',
        ar: 'أشواك بيضاء أو صفراء أو بنية.'
      },
      leafType: {
        es: 'Hojas transformadas en espinas; tallos carnosos, verdes y frecuentemente columnares.',
        ca: 'Fulles transformades en espines; tiges carnoses, verdes i sovint columnars.',
        en: 'Modified spines growing from areoles; stem carries out photosynthesis',
        ar: 'أشواك متحورة نامية من هالات خاصة مع تمثيل ضوئي عبر الساق'
      },
      plantingSeason: {
        es: 'Primavera o principios de verano.',
        ca: "Primavera o principi d'estiu.",
        en: 'Spring or early summer.',
        ar: 'الربيع أو أوائل الصيف.'
      }
    },
    toxicity: {
      isToxicToPets: true,
      isToxicToHumans: false,
      details: {
        es: 'Humanos: Generalmente no son tóxicos, pero las espinas pueden causar lesiones. No ingerir especies desconocidas. Mascotas: La toxicidad depende de la especie. Las espinas pueden causar lesiones y algunas variedades pueden provocar molestias si se ingieren.',
        ca: "Humans: Generalment no són tòxics, però les espines poden provocar lesions. No ingereixis espècies desconegudes. Mascotes: La toxicitat depèn de l'espècie. Les espines poden causar lesions i algunes varietats poden provocar molèsties si s'ingereixen.",
        en: 'Toxicity depends on the species. Mechanical injury from spines is common; do not assume all are safe for pets.',
        ar: 'تعتمد السمية على النوع، وتشكل الأشواك خطراً للإصابات الميكانيكية للحيوانات الأليفة.'
      }
    },
    commonUses: {
      es: 'Plantas ornamentales, colecciones botánicas y jardinería de bajo consumo de agua.',
      ca: 'Plantes ornamentals, col·leccions botàniques i xerojardineria.',
      en: 'Ornamental plants, botanical collections, and drought-tolerant landscaping (xeriscaping).',
      ar: 'نباتات زينة ومجموعات نباتية وحدائق قليلة الاستهلاك المائي.'
    },
    curiosities: {
      es: [
        'Almacenan agua en sus tallos carnosos y muchas especies presentan espinas en lugar de hojas.'
      ],
      ca: [
        "Emmagatzemen aigua a les tiges carnoses i moltes espècies presenten espines en lloc de fulles."
      ],
      en: [
        'Cacti store massive reserves of water in their succulent stem tissues to withstand prolonged drought.'
      ],
      ar: [
        'تستطيع نباتات الصبار تخزين كميات هائلة من الماء في أنسجتها للبقاء خلال فترات الجفاف الطويلة.'
      ]
    },
    careTools: {
      lightMeter: {
        es: {
          hoursOfLight: '6-8 horas de luz abundante, según la especie.',
          exposureType: 'Sol directo o luz muy brillante.',
          adequateIntensity: 'Alta, aproximadamente 3.000-20.000 lux en interior; mayor en exterior.',
          recommendation: 'Colócalo junto a una ventana muy luminosa o en el exterior, acostumbrándolo gradualmente al sol directo para evitar quemaduras.'
        },
        ca: {
          hoursOfLight: "6-8 hores de llum abundant, segons l'espècie.",
          exposureType: 'Sol directe o llum molt intensa.',
          adequateIntensity: "Alta, aproximadament 3.000-20.000 lux en interiors; més a l'exterior.",
          recommendation: "Col·loca'l al costat d'una finestra molt lluminosa o a l'exterior, acostumant-lo gradualment al sol directe per evitar cremades."
        },
        en: {
          hoursOfLight: '6-8 hours daily.',
          exposureType: 'Direct sun or very bright light.',
          adequateIntensity: 'High, approximately 3,000-20,000 lux indoors.',
          recommendation: 'Place on a bright sunny window or patio, acclimating gradually to direct sun.'
        },
        ar: {
          hoursOfLight: '6-8 ساعات يومياً.',
          exposureType: 'شمس مباشرة أو ضوء ساطع جداً.',
          adequateIntensity: 'عالية، حوالي 3,000-20,000 لوكس.',
          recommendation: 'ضعه بجانب نافذة مشمسة مع تعويده تدريجياً على الشمس المباشرة.'
        }
      },
      wateringCalc: {
        es: {
          wateringFrequency: 'Cada 2-3 semanas en verano y cada 4-6 semanas en invierno, orientativamente.',
          wateringAmount: '100-200 ml para una maceta pequeña; ajustar al tamaño y comprobar que el sustrato esté seco.',
          recommendation: 'Humedece el sustrato y deja escurrir completamente el agua. No dejes agua acumulada en el plato de la maceta.'
        },
        ca: {
          wateringFrequency: "Cada 2-3 setmanes a l'estiu i cada 4-6 setmanes a l'hivern, orientativament.",
          wateringAmount: '100-200 ml per a un test petit; ajusta-ho a la mida i comprova que el substrat estigui sec.',
          recommendation: "Humiteja el substrat i deixa que l'aigua sobrant s'escorri completament. No deixis aigua acumulada al plat del test."
        },
        en: {
          wateringFrequency: 'Every 2-3 weeks in summer and every 4-6 weeks in winter.',
          wateringAmount: '100-200 ml for a small pot; check that soil is completely dry.',
          recommendation: 'Soak substrate and allow all excess water to drain completely.'
        },
        ar: {
          wateringFrequency: 'كل 2-3 أسابيع في الصيف وكل 4-6 أسابيع في الشتاء.',
          wateringAmount: '100-200 مل للأصيص الصغير مع التأكد من جفاف التربة.',
          recommendation: 'رطب التربة واترك الماء الزائد يتصرف تماماً.'
        }
      },
      idealConditions: {
        es: {
          temperature: '15-30 °C.',
          humidity: '20-40 %.',
          light: 'Luz solar directa o muy brillante.',
          soil: 'Sustrato mineral, arenoso y muy bien drenado.',
          watering: 'Escaso, solo cuando el sustrato esté completamente seco.',
          summary: 'Colócalo junto a una ventana muy luminosa o en el exterior, acostumbrándolo gradualmente al sol directo para evitar quemaduras.'
        },
        ca: {
          temperature: '15-30 °C.',
          humidity: '20-40 %.',
          light: 'Llum solar directa o molt intensa.',
          soil: 'Substrat mineral, sorrenc i molt ben drenat.',
          watering: 'Escàs, només quan el substrat estigui completament sec.',
          summary: "Col·loca'l al costat d'una finestra molt lluminosa o a l'exterior, acostumant-lo gradualment al sol directe per evitar cremades."
        },
        en: {
          temperature: '15-30 °C.',
          humidity: '20-40%.',
          light: 'Direct or very bright sunlight.',
          soil: 'Mineral, sandy, well-draining soil.',
          watering: 'Sparse, only when soil is completely dry.',
          summary: 'Provide bright light, dry airflow, and soak only when completely dry.'
        },
        ar: {
          temperature: '15-30 درجة مئوية.',
          humidity: '20-40%.',
          light: 'ضوء شمس مباشر أو ساطع جداً.',
          soil: 'تربة معدنية رملية جيدة التصريف.',
          watering: 'قليل، فقط عندما تجف التربة تماماً.',
          summary: 'ضعه في إضاءة قوية وتهوية جافة مع ري متباعد.'
        }
      },
      careGuide: {
        es: {
          light: {
            requirement: 'Luz intensa y abundante.',
            placement: 'Colócalo junto a una ventana muy luminosa o en el exterior, acostumbrándolo gradualmente al sol directo para evitar quemaduras.'
          },
          watering: {
            frequency: 'Riega cada 2-3 semanas en verano y reduce considerablemente el riego durante el invierno, según la especie.',
            amount: 'Humedece el sustrato y deja escurrir completamente el agua.',
            tips: 'No dejes agua acumulada en el plato de la maceta.'
          },
          temperature: {
            ideal: '18-28 °C.',
            min: 'Mínimo: 5 °C — Máximo: 40 °C. La tolerancia al frío depende de la especie; evita heladas en cactus tropicales.'
          },
          humidity: {
            percentage: 'Baja, entre el 20 % y el 40 %.',
            advice: 'No pulverices agua sobre el cuerpo ni las espinas, ya que la humedad persistente favorece los hongos. Mantén un ambiente ventilado.'
          },
          soil: {
            type: 'Utiliza un sustrato mineral para cactus, con arena gruesa, piedra pómez o perlita que facilite la aireación de las raíces.',
            drainage: 'Necesita un drenaje excelente. La maceta debe tener agujeros y no debe acumularse agua alrededor de las raíces.'
          },
          fertilizer: {
            frequency: 'Abona cada 4-6 semanas durante el crecimiento activo, normalmente en primavera y verano.',
            type: 'Utiliza fertilizante específico para cactus, diluido y con bajo contenido de nitrógeno.'
          },
          pruning: {
            season: 'No necesita poda habitual. Retira únicamente partes dañadas o enfermas durante el crecimiento activo.',
            technique: 'Utiliza herramientas limpias y guantes resistentes. Evita manipular directamente las espinas y no cortes tejido sano innecesariamente.'
          },
          seasonalAdvice: {
            spring: 'Aumenta progresivamente el riego y la exposición solar. Trasplanta si la maceta está llena de raíces.',
            summer: 'Mantén una iluminación abundante y riega únicamente cuando el sustrato esté completamente seco.',
            autumn: 'Reduce gradualmente el riego y prepara la planta para su periodo de reposo.',
            winter: 'Riega muy poco y protégelo de las heladas, especialmente si pertenece a una especie sensible al frío.'
          },
          commonIssues: [
            '¿Por qué se arruga? Puede indicar falta de agua o raíces dañadas.',
            '¿Por qué se vuelve blando? Generalmente es señal de exceso de humedad y posible pudrición.',
            '¿Por qué cambia de color? Puede deberse a quemaduras solares, frío o estrés.',
            '¿Por qué no crece? Muchos cactus tienen un crecimiento naturalmente lento.'
          ],
          precautions: 'Humanos: Generalmente no son tóxicos, pero las espinas pueden causar lesiones. No ingerir especies desconocidas. Mascotas: La toxicidad depende de la especie. Las espinas pueden causar lesiones y algunas variedades pueden provocar molestias si se ingieren.'
        },
        ca: {
          light: {
            requirement: 'Llum intensa i abundant.',
            placement: "Col·loca'l al costat d'una finestra molt lluminosa o a l'exterior, acostumant-lo gradualment al sol directe per evitar cremades."
          },
          watering: {
            frequency: "Rega cada 2-3 setmanes a l'estiu i redueix considerablement el reg durant l'hivern, segons l'espècie.",
            amount: "Humiteja el substrat i deixa que l'aigua sobrant s'escorri completament.",
            tips: 'No deixis aigua acumulada al plat del test.'
          },
          temperature: {
            ideal: '18-28 °C.',
            min: "Mínim: 5 °C — Màxim: 40 °C. La tolerància al fred depèn de l'espècie; evita les gelades en cactus tropicals."
          },
          humidity: {
            percentage: 'Baixa, entre el 20 % i el 40 %.',
            advice: 'No polvoritzis aigua sobre el cos ni les espines, perquè la humitat persistent afavoreix els fongs. Mantén un ambient ventilat.'
          },
          soil: {
            type: 'Substrat mineral per a cactus amb sorra gruixuda o perlita.',
            drainage: 'Drenatge excel·lent amb forats al test per evitar acumulació d’aigua.'
          },
          fertilizer: {
            frequency: 'Cada 4-6 setmanes a la primavera i estiu.',
            type: 'Fertilitzant específic per a cactus baix en nitrogen.'
          },
          pruning: {
            season: 'No necessita poda habitual; retira només parts danyades.',
            technique: 'Utilitza guants resistents i eines netes.'
          },
          seasonalAdvice: {
            spring: 'Augmenta progressivament el reg i la llum solar.',
            summer: 'Mantén molta llum i rega només amb el substrat sec.',
            autumn: 'Redueix gradualment el reg.',
            winter: 'Rega molt poc i protegeix-lo de les gelades.'
          },
          commonIssues: [
            "Es arruga: pot indicar falta d'aigua o arrels danyades.",
            "Es torna tou: excés d'humitat o podridura."
          ],
          precautions: "Humans: Generalment no són tòxics, però les espines poden provocar lesions. No ingereixis espècies desconegudes. Mascotes: La toxicitat depèn de l'espècie. Les espines poden causar lesions i algunes varietats poden provocar molèsties si s'ingereixen."
        },
        en: {
          light: {
            requirement: 'Bright direct sun or intense light.',
            placement: 'Place on a sunny windowsill or outdoor spot, acclimating gradually.'
          },
          watering: {
            frequency: 'Every 2-3 weeks in summer and every 4-6 weeks in winter.',
            amount: '100-200 ml for a small pot.',
            tips: 'Let soil dry out completely before watering again.'
          },
          temperature: {
            ideal: '18-28 °C.',
            min: '15-30 °C.'
          },
          humidity: {
            percentage: '20-40%.',
            advice: 'Avoid misting; keep well ventilated.'
          },
          soil: {
            type: 'Mineral, sandy cactus mix.',
            drainage: 'Fast drainage is essential.'
          },
          fertilizer: {
            frequency: 'Every 4-6 weeks during active spring/summer growth.',
            type: 'Low-nitrogen cactus fertilizer.'
          },
          pruning: {
            season: 'No regular pruning required.',
            technique: 'Use gloves and clean tools if removing damaged tissue.'
          },
          seasonalAdvice: {
            spring: 'Gradually increase sunlight and watering.',
            summer: 'Provide abundant light; water only when soil is completely dry.',
            autumn: 'Gradually reduce watering.',
            winter: 'Water rarely and protect from frost.'
          },
          commonIssues: ['Softness indicates overwatering; shriveling indicates thirst.'],
          precautions: 'Toxicity depends on species; watch out for sharp spines.'
        },
        ar: {
          light: {
            requirement: 'شمس مباشرة أو ضوء ساطع جداً.',
            placement: 'ضعه بجانب نافذة مشمسة مع تعويده تدريجياً.'
          },
          watering: {
            frequency: 'كل 2-3 أسابيع صيفاً وكل 4-6 أسابيع شتاءً.',
            amount: '100-200 مل للأصيص الصغير.',
            tips: 'اسقِ فقط عند جفاف التربة تماماً.'
          },
          temperature: {
            ideal: '18-28 درجة مئوية.',
            min: '15-30 درجة مئوية.'
          },
          humidity: {
            percentage: '20-40%.',
            advice: 'تجنب الرش بالماء وحافظ على تهوية جيدة.'
          },
          soil: {
            type: 'تربة معدنية رملية للصبار.',
            drainage: 'تصريف ممتاز ضروري لمنع التعفن.'
          },
          fertilizer: {
            frequency: 'كل 4-6 أسابيع خلال النمو النشط.',
            type: 'سماد خاص بالصبار منخفض النيتروجين.'
          },
          pruning: {
            season: 'لا يحتاج لتقليم منتظم.',
            technique: 'استخدم قفازات متينة وأدوات نظيفة عند إزالة الأجزاء التالفة.'
          },
          seasonalAdvice: {
            spring: 'زد الإضاءة والري تدريجياً.',
            summer: 'حافظ على إضاءة وفيرة ولا تسقِ إلا بعد جفاف التربة.',
            autumn: 'قلل الري تدريجياً.',
            winter: 'ري قليل جداً وحماية من الصقيع.'
          },
          commonIssues: ['الليونة تدل على زيادة الماء، والانكماش يدل على العطش.'],
          precautions: 'تعتمد السمية على النوع؛ انتبه للأشواك الحادة.'
        }
      }
    }
  },

  albahaca: {
    id: 'albahaca',
    name: {
      es: 'Albahaca',
      ca: 'Alfàbrega',
      en: 'Basil',
      ar: 'ريحان'
    },
    scientificName: 'Ocimum basilicum',
    family: 'Lamiaceae',
    origin: {
      es: 'Regiones tropicales de Asia',
      ca: 'Regions tropicals d\'Àsia',
      en: 'Tropical regions of Asia',
      ar: 'المناطق الاستوائية في آسيا'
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
      es: 'Lugar muy luminoso o terraza soleada',
      ca: 'Finestra molt lluminosa o terrassa',
      en: 'Bright sunny spot or balcony',
      ar: 'مكان شديد الإضاءة أو شرفة مشمسة'
    },
    description: {
      es: 'Planta herbácea aromática originaria de regiones tropicales de Asia. Presenta hojas verdes y fragantes, tallos ramificados y pequeñas flores que pueden ser blancas o rosadas.',
      ca: 'Planta herbàcia aromàtica originària de regions tropicals d\'Àsia. Presenta fulles verdes i fragants, tiges ramificades i flors blanques o rosades.',
      en: 'An aromatic herbaceous plant native to tropical Asian regions. Features fragrant green leaves, branching stems, and small white or pinkish blossoms.',
      ar: 'نبات عشبي عطري موطنه المناطق الاستوائية في آسيا، يتميز بأوراقه الخضراء الفواحة وأزهاره البيضاء أو الوردية الصغيرة.'
    },
    care: {
      light: {
        es: {
          title: 'Lugares Muy Luminosos',
          desc: 'Prefiere lugares muy luminosos con aproximadamente 5-6 horas de sol al día. En zonas muy calurosas agradece protección durante las horas de máxima intensidad.'
        },
        ca: {
          title: 'Llocs Molt Lluminosos',
          desc: 'Prefereix llocs molt lluminosos amb 5-6 hores de sol al dia. Protegir en hores de màxima calor.'
        },
        en: {
          title: 'Bright Sunshine',
          desc: 'Prefers bright locations with 5-6 hours of sunshine daily. Protect from harsh afternoon scorch in hot climates.'
        },
        ar: {
          title: 'إضاءة قوية',
          desc: 'تفضل أماكن غنية بالإضاءة مع 5-6 ساعات شمس يومياً وحمايتها من حرارة الظهيرة الشديدة.'
        }
      },
      watering: {
        es: {
          title: 'Riego Regular',
          desc: 'Necesita riego regular para mantener el sustrato ligeramente húmedo. Evitar tanto la sequedad prolongada como el encharcamiento.'
        },
        ca: {
          title: 'Reg Regular',
          desc: 'Rega regular per mantenir el substrat lleugerament humit sense entollar.'
        },
        en: {
          title: 'Regular Watering',
          desc: 'Needs regular watering to keep the substrate lightly moist. Avoid prolonged dryness and waterlogging.'
        },
        ar: {
          title: 'ري منتظم',
          desc: 'تحتاج إلى ري منتظم لإبقاء التربة رطبة باعتدال وتجنب الجفاف التام أو الركود المائي.'
        }
      },
      temperature: {
        es: {
          title: 'Sensible al Frío',
          desc: 'Se desarrolla mejor entre 18 y 30 °C. Es sensible al frío y no tolera las heladas.'
        },
        ca: {
          title: 'Sensible al Fred',
          desc: 'Es desenvolupa millor entre 18 i 30 °C. És sensible al fred i no tolera les glaçades.'
        },
        en: {
          title: 'Frost Sensitive',
          desc: 'Thrives between 18 and 30 °C. Sensitive to cold and intolerant of frost.'
        },
        ar: {
          title: 'حساسة للبرودة',
          desc: 'تنمو أفضل بين 18 و 30 درجة مئوية ولا تتحمل الصقيع إطلاقاً.'
        }
      },
      humidity: {
        es: 'Prefiere humedad ambiental moderada y buena circulación del aire.',
        ca: 'Prefereix humitat ambiental moderada i bona circulació de l\'aire.',
        en: 'Prefers moderate ambient humidity and good air circulation.',
        ar: 'تفضل رطوبة جوية معتدلة وتهوية جيدة.'
      },
      soil: {
        es: 'Sustrato fértil, ligero y bien drenado, enriquecido con materia orgánica.',
        ca: 'Substrat fèrtil, lleuger i ben drenat, enriquit amb matèria orgànica.',
        en: 'Fertile, light, and well-draining soil enriched with organic matter.',
        ar: 'تربة خصبة وخفيفة وجيدة التصريف وغنية بالسماد العضوي.'
      }
    },
    characteristics: {
      leafType: {
        es: 'Hojas opuestas, aovadas, verde lustroso y textura sedosa',
        ca: 'Fulles oposades, ovades, verd lluent i textura sedosa',
        en: 'Opposite, ovate, glossy aromatic leaves with silky texture',
        ar: 'أوراق متقابلة بيضاوية ملساء ولونها أخضر زاهٍ'
      },
      flowerColor: {
        es: 'Espigas terminales con flores blancas o rosadas',
        ca: 'Espigues terminals amb flors blanques o rosades',
        en: 'Terminal spikes with white or pinkish tubular blooms',
        ar: 'سنابل طرفية تحمل أزهاراً بيضاء أو مائلة للوردي'
      }
    },
    toxicity: {
      isToxicToPets: false,
      isToxicToHumans: false,
      details: {
        es: 'La albahaca culinaria se considera generalmente segura para perros y gatos en pequeñas cantidades. No debe confundirse con otras especies de plantas aromáticas.',
        ca: 'L\'alfàbrega culinària és segura per a gossos i gats en petites quantitats.',
        en: 'Culinary basil is generally safe for dogs and cats in moderation.',
        ar: 'يعتبر الريحان آمناً للقطط والكلاب بكميات معتدلة.'
      }
    },
    commonUses: {
      es: 'Condimento culinario, especialmente en platos mediterráneos, salsas, ensaladas e infusiones.',
      ca: 'Condiment culinari, salses com el pesto, amanides i infusions.',
      en: 'Culinary seasoning, especially in Mediterranean dishes, pestos, salads, and herbal teas.',
      ar: 'تتبيل الأطعمة والمأكولات المتوسطية والصلصات والسلطات والشاي العطري.'
    },
    curiosities: {
      es: [
        'La albahaca pertenece a la misma familia botánica que la menta, la lavanda y el romero.',
        'Pellizcar periódicamente los brotes apicales estimula una planta más frondosa y evita la floración prematura.'
      ],
      ca: [
        'L\'alfàbrega pertany a la mateixa família botànica que la menta, la lavanda i el romaní.'
      ],
      en: [
        'Basil belongs to the Lamiaceae mint family, sharing ancestry with lavender and rosemary.'
      ],
      ar: [
        'ينتمي الريحان إلى عائلة النعناع الشفوية، وهي نفس عائلة الخزامى وإكليل الجبل.'
      ]
    }
  },

  hierbabuena: {
    id: 'hierbabuena',
    name: {
      es: 'Hierbabuena',
      ca: 'Herba-sana',
      en: 'Spearmint',
      ar: 'نعناع بلدي'
    },
    scientificName: 'Mentha spicata',
    family: 'Lamiaceae',
    origin: {
      es: 'Región mediterránea y Europa',
      ca: 'Regió mediterrània i Europa',
      en: 'Mediterranean region and Europe',
      ar: 'حوض البحر الأبيض المتوسط وأوروبا'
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
      en: ['Aromatic', 'Medicinal', 'Tea Herb', 'Fast Growing'],
      ar: ['عطري', 'طبي', 'مشروبات', 'سريع النمو']
    },
    size: {
      es: '30 a 50 cm',
      ca: '30 a 50 cm',
      en: '30 to 50 cm',
      ar: '30 إلى 50 سم'
    },
    location: {
      es: 'Luz abundante o semisombra',
      ca: 'Llum abundant o semisombra',
      en: 'Bright light or partial shade',
      ar: 'ضوء وفير أو ظل جزئي'
    },
    description: {
      es: 'Planta herbácea perenne y aromática conocida por sus hojas verdes y su característico aroma fresco. Se extiende mediante tallos subterráneos y puede formar grupos densos.',
      ca: 'Planta herbàcia perenne i aromàtica coneguda per les seves fulles verdes i la seva aroma fresca. S\'estén mitjançant tiges subterrànies.',
      en: 'An aromatic perennial herb known for its vibrant green leaves and distinct fresh scent. Spreads through rhizomes forming dense colonies.',
      ar: 'نبات عشبي معمر وعطري معروف بأوراقه الخضراء ورائحته المنعشة، ينتشر بجذور أرضية مشكلاً تجمعات كثيفة.'
    },
    care: {
      light: {
        es: {
          title: 'Luz Abundante y Semisombra',
          desc: 'Prefiere luz abundante y tolera semisombra. En climas calurosos conviene protegerla del sol más intenso.'
        },
        ca: {
          title: 'Llum Abundant i Semisombra',
          desc: 'Prefereix llum abundant i tolera semisombra. Protegir del sol abrasador.'
        },
        en: {
          title: 'Bright Light or Partial Shade',
          desc: 'Prefers ample light and tolerates partial shade. In hot climates, protect from scorching midday sun.'
        },
        ar: {
          title: 'ضوء ساطع وظل جزئي',
          desc: 'تفضل الضوء الوفير وتتحمل الظل الجزئي، مع ضرورة حمايتها من الشمس الحارقة صيفاً.'
        }
      },
      watering: {
        es: {
          title: 'Riego Frecuente',
          desc: 'Necesita riego frecuente, especialmente durante los meses cálidos. Mantener el sustrato ligeramente húmedo, sin encharcarlo.'
        },
        ca: {
          title: 'Reg Freqüent',
          desc: 'Necessita reg freqüent, sobretot a l\'estiu. Mantenir la terra humida sense entollar.'
        },
        en: {
          title: 'Frequent Watering',
          desc: 'Requires frequent watering, particularly in warm weather. Keep soil lightly moist without standing water.'
        },
        ar: {
          title: 'ري متكرر',
          desc: 'تحتاج إلى ري متكرر خلال الأشهر الدافئة مع ترطيب مستمر للتربة دون ركود مائي.'
        }
      },
      temperature: {
        es: {
          title: 'Clima Templado',
          desc: 'Crece bien aproximadamente entre 15 y 25 °C. Puede tolerar temperaturas inferiores, aunque su crecimiento disminuye.'
        },
        ca: {
          title: 'Clima Temperat',
          desc: 'Creix bé entre 15 i 25 °C. Tolera fred moderat frenant el creixement.'
        },
        en: {
          title: 'Temperate Climate',
          desc: 'Grows best between 15 and 25 °C. Tolerates lower temperatures with slowed winter growth.'
        },
        ar: {
          title: 'مناخ معتدل',
          desc: 'تنمو جيداً بين 15 و 25 درجة مئوية وتتحمل درجات الحرارة المنخفضة.'
        }
      },
      humidity: {
        es: 'Agradece una humedad ambiental moderada o relativamente alta.',
        ca: 'Agraeix una humitat ambiental moderada o alta.',
        en: 'Appreciates moderate to relatively high ambient humidity.',
        ar: 'تفضل الرطوبة الجوية المعتدلة أو العالية نسبياً.'
      },
      soil: {
        es: 'Sustrato fértil, fresco y rico en materia orgánica, con buen drenaje.',
        ca: 'Substrat fèrtil, fresc i ric en matèria orgànica, amb bon drenatge.',
        en: 'Fertile, moist, organically rich soil with reliable drainage.',
        ar: 'تربة خصبة ورطبة وغنية بالمواد العضوية مع تصريف سليم.'
      }
    },
    characteristics: {
      leafType: {
        es: 'Hojas lanceoladas u ovaladas, dentadas y muy fragantes',
        ca: 'Fulles lanceolades o ovalades, dentades i molt fragants',
        en: 'Lance-shaped or ovate, serrated, strongly scented leaves',
        ar: 'أوراق رمحية مسننة ذات رائحة عطرية قوية'
      }
    },
    toxicity: {
      isToxicToPets: true,
      isToxicToHumans: false,
      details: {
        es: 'La hierbabuena no debe considerarse automáticamente segura para mascotas. La ingestión de cantidades importantes puede provocar molestias digestivas.',
        ca: 'No és completament segura per a mascotes; en quantitats grans pot provocar molèsties digestives.',
        en: 'Not automatically safe for pets; ingestion of significant quantities can cause digestive upset.',
        ar: 'لا تعتبر آمنة للحيوانات الأليفة إن استُهلكت بكميات كبيرة حيث قد تسبب اضطرابات معوية.'
      }
    },
    commonUses: {
      es: 'Uso culinario, preparación de bebidas, aromatización de alimentos y cultivo ornamental.',
      ca: 'Ús culinari, preparació de begudes, aromatització i cultiu ornamental.',
      en: 'Culinary uses, beverage preparation, food flavoring, and ornamental gardening.',
      ar: 'الاستخدام في الطبخ، وتحضير المشروبات والشاي، وإضفاء نكهة على الأطعمة والزينة.'
    },
    curiosities: {
      es: [
        'Se propaga con facilidad mediante sus tallos subterráneos, por lo que puede ocupar rápidamente el espacio disponible.',
        'Se recomienda cultivarla en macetas independientes para contener sus vigorosos rizomas.'
      ],
      ca: [
        'Es propaga amb gran facilitat mitjançant tiges subterrànies i estolons.'
      ],
      en: [
        'Propagates aggressively through underground rhizomes, quickly spreading across available space.'
      ],
      ar: [
        'تنتشر بسهولة فائقة عبر سيقانها وجذورها الأرضية لتغطي المساحة المتاحة بسرعة.'
      ]
    }
  },

  margarita: {
    id: 'margarita',
    name: {
      es: 'Margarita',
      ca: 'Margarida',
      en: 'Daisy',
      ar: 'أقحوان / بكرية'
    },
    scientificName: 'Bellis perennis',
    family: 'Asteraceae',
    origin: {
      es: 'Europa',
      ca: 'Europa',
      en: 'Europe',
      ar: 'أوروبا'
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
      en: ['Outdoor', 'Flowering', 'Low Maintenance', 'Meadow'],
      ar: ['خارجي', 'مزهر', 'سهل الصيانة', 'مروج']
    },
    size: {
      es: '15 a 30 cm',
      ca: '15 a 30 cm',
      en: '15 to 30 cm',
      ar: '15 إلى 30 سم'
    },
    location: {
      es: 'Exterior soleado o semisombra luminosa',
      ca: 'Exterior assolellat o semisombra',
      en: 'Sunny outdoor spot or bright partial shade',
      ar: 'خارجي مشمس أو ظل مشرق'
    },
    description: {
      es: 'Pequeña planta herbácea perenne originaria de Europa. Presenta hojas agrupadas cerca del suelo y flores con un centro amarillo rodeado de pétalos blancos o rosados.',
      ca: 'Petita planta herbàcia perenne originària d\'Europa. Presenta fulles agrupades a terra i flors amb centre groc envoltat de pètals blancs o rosats.',
      en: 'A small perennial herbaceous wildflower native to Europe. Displays a basal rosette of leaves and cheerful blooms with yellow centers and white or pinkish petals.',
      ar: 'نبات عشبي معمر صغير موطنه أوروبا، يتميز بأوراق قريبة من سطح التربة وأزهار بمركز أصفر تحيط به بتلات بيضاء أو وردية.'
    },
    care: {
      light: {
        es: {
          title: 'Soleado o Semisombra Luminosa',
          desc: 'Prefiere lugares soleados o con semisombra luminosa.'
        },
        ca: {
          title: 'Assolellat o Semisombra',
          desc: 'Prefereix llocs assolellats o amb semisombra lluminosa.'
        },
        en: {
          title: 'Sunny or Light Shade',
          desc: 'Prefers sunny locations or bright partial shade.'
        },
        ar: {
          title: 'مشمس أو ظل مضيء',
          desc: 'تفضل الأماكن المشمسة أو ذات الظل المضيء الخفيف.'
        }
      },
      watering: {
        es: {
          title: 'Riegos Regulares',
          desc: 'Necesita riegos regulares para mantener el sustrato ligeramente húmedo. Evitar que permanezca encharcado.'
        },
        ca: {
          title: 'Regs Regulars',
          desc: 'Rega regular per mantenir la terra humida sense entollar.'
        },
        en: {
          title: 'Regular Watering',
          desc: 'Needs regular watering to keep the substrate lightly moist. Avoid waterlogged conditions.'
        },
        ar: {
          title: 'ري منتظم',
          desc: 'تحتاج إلى ري منتظم للحفاظ على رطوبة معتدلة وتجنب تجمع الماء.'
        }
      },
      temperature: {
        es: {
          title: 'Clima Templado y Fresco',
          desc: 'Se desarrolla especialmente bien en climas templados y frescos, aproximadamente entre 10 y 22 °C.'
        },
        ca: {
          title: 'Clima Temperat i Fresc',
          desc: 'Es desenvolupa especialment bé en climes temperats i frescos, entre 10 i 22 °C.'
        },
        en: {
          title: 'Cool & Mild Climate',
          desc: 'Thrives in mild and cool temperate climates, between 10 and 22 °C.'
        },
        ar: {
          title: 'معتدل ومائل للبرودة',
          desc: 'تزدهر في المناخات المعتدلة والباردة اللطيفة بين 10 و 22 درجة مئوية.'
        }
      },
      humidity: {
        es: 'Tolera la humedad ambiental habitual de los jardines y prefiere suelos que no permanezcan saturados de agua.',
        ca: 'Tolera la humitat ambiental habitual dels jardins sense saturació d\'aigua.',
        en: 'Tolerates typical garden humidity levels; avoids saturated soils.',
        ar: 'تتحمل رطوبة الحدائق المعتادة وتتجنب تشبع التربة بالماء.'
      },
      soil: {
        es: 'Suelo fértil, fresco y bien drenado, con cierta cantidad de materia orgánica.',
        ca: 'Sòl fèrtil, fresc i ben drenat, amb matèria orgànica.',
        en: 'Fertile, moist, well-draining soil with good organic matter content.',
        ar: 'تربة خصبة ورطبة وجيدة الصرف مع نسبة مناسبة من المواد العضوية.'
      }
    },
    characteristics: {
      leafType: {
        es: 'Hojas espatuladas u obovadas dispuestas en roseta basal',
        ca: 'Fulles espatulades en roseta basal',
        en: 'Spatulate leaves forming a compact basal rosette',
        ar: 'أوراق ملعقية الشكل تنمو في قاعدة قريبة من سطح الأرض'
      },
      flowerColor: {
        es: 'Capítulos florales con lígulas blancas y botón amarillo',
        ca: 'Capítols amb lígules blanques i botó groc central',
        en: 'Ray florets white or pinkish surrounding yellow disc florets',
        ar: 'بتلات بيضاء أو وردية تحيط بمركز أصفر ذهبي'
      }
    },
    toxicity: {
      isToxicToPets: true,
      isToxicToHumans: false,
      details: {
        es: 'No debe considerarse una planta comestible ni completamente inocua para mascotas. La ingestión puede provocar molestias y conviene evitarla.',
        ca: 'No és comestible ni completament innòcua per a mascotes; pot causar molèsties digestives.',
        en: 'Not considered edible or completely harmless to pets; ingestion can cause mild gastrointestinal upset.',
        ar: 'لا تعتبر صالحة للأكل أو آمنة تماماً للحيوانات الأليفة وقد تسبب اضطرابات هضمية.'
      }
    },
    commonUses: {
      es: 'Jardinería ornamental, céspedes floridos, borduras y decoración de jardines.',
      ca: 'Jardineria ornamental, gespes florides, vores i decoració de jardins.',
      en: 'Ornamental landscaping, flowering lawns, borders, and garden decoration.',
      ar: 'أغراض الزينة، والمروج المزهرة، وحواف الممرات وتجميل الحدائق.'
    },
    curiosities: {
      es: [
        'Lo que parece una única flor es en realidad una inflorescencia formada por numerosas flores diminutas.',
        'Sus flores se cierran al anochecer y vuelven a abrirse con las primeras luces del alba.'
      ],
      ca: [
        'Allò que sembla una sola flor és en realitat una inflorescència composta per desenes de flors diminutes.'
      ],
      en: [
        'What appears to be a single flower is actually an inflorescence made up of dozens of tiny florets.'
      ],
      ar: [
        'ما يبدو كزهرة واحدة هو في الواقع نورة مركبة من عشرات الزهيرات الدقيقة.'
      ]
    }
  },

  limonero: {
    id: 'limonero',
    name: {
      es: 'Limonero',
      ca: 'Llimoner',
      en: 'Lemon Tree',
      ar: 'شجرة ليمون'
    },
    scientificName: 'Citrus × limon',
    family: 'Rutaceae',
    origin: {
      es: 'Asia',
      ca: 'Àsia',
      en: 'Asia',
      ar: 'آسيا'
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
      es: '2 a 5 metros en tierra (1,5 m en maceta grande)',
      ca: '2 a 5 metres a terra (1,5 m en test)',
      en: '2 to 5 meters in ground (1.5 m in containers)',
      ar: '2 إلى 5 أمتار في الأرض (1.5 متر في الأحواض)'
    },
    location: {
      es: 'Exterior muy soleado resguardado del viento',
      ca: 'Exterior assolellat protegit del vent',
      en: 'Sunny outdoor spot protected from harsh winds',
      ar: 'مكان خارجي مشمس ومحمي من الرياح'
    },
    description: {
      es: 'Árbol frutal perenne de origen asiático, cultivado ampliamente en regiones mediterráneas. Tiene hojas verdes aromáticas, flores blancas y frutos amarillos ricos en ácido cítrico.',
      ca: 'Arbre fruiter perenne d\'origen asiàtic, cultivat àmpliament a la Mediterrània. Fulles aromàtiques, flors blanques de tarongina i llimons rics en àcid cítric.',
      en: 'An evergreen fruit tree of Asian origin, widely cultivated across Mediterranean regions. Features aromatic leaves, white fragrant blossoms, and citrus fruits rich in citric acid.',
      ar: 'شجرة فاكهة دائمة الخضرة موطنها آسيا، تزرع بكثرة في مناطق البحر الأبيض المتوسط، وتتميز بأوراق عطرية وأزهار بيضاء وثمار غنية بحمض الستريك.'
    },
    care: {
      light: {
        es: {
          title: 'Sol Directo Abundante',
          desc: 'Necesita mucha luz y preferiblemente sol directo durante unas 6-8 horas diarias.'
        },
        ca: {
          title: 'Sol Directe Abundant',
          desc: 'Necessita molta llum i preferiblement sol directe durant unes 6-8 hores diàries.'
        },
        en: {
          title: 'Abundant Direct Sun',
          desc: 'Needs ample light, preferably direct sunshine for 6-8 hours daily.'
        },
        ar: {
          title: 'شمس مباشرة ووفيرة',
          desc: 'تحتاج إلى ضوء وفير وشمس مباشرة لمدة 6-8 ساعات يومياً.'
        }
      },
      watering: {
        es: {
          title: 'Riego Regular y Controlado',
          desc: 'Necesita riego regular, especialmente durante la floración y la formación de frutos. Dejar secar ligeramente la superficie del sustrato entre riegos y evitar el encharcamiento.'
        },
        ca: {
          title: 'Reg Regular i Controlat',
          desc: 'Reg regular especialment durant floració i quallat. Deixar assecar lleugerament la superfície i evitar entollaments.'
        },
        en: {
          title: 'Regular Controlled Watering',
          desc: 'Requires regular watering, especially during bloom and fruit set. Let topsoil dry slightly between waterings; avoid standing water.'
        },
        ar: {
          title: 'ري منتظم ومضبوط',
          desc: 'تحتاج إلى ري منتظم خلال فترات التزهير والإثمار مع ترك السطح يجف قليلاً ومنع تجمع المياه.'
        }
      },
      temperature: {
        es: {
          title: 'Cálido y Sensible a Heladas',
          desc: 'Prefiere temperaturas aproximadas de 15 a 30 °C. Es sensible a las heladas, especialmente cuando se cultiva en maceta.'
        },
        ca: {
          title: 'Càlid i Sensible a Glaçades',
          desc: 'Prefereix de 15 a 30 °C. Molt sensible a les glaçades en test.'
        },
        en: {
          title: 'Warm & Frost Tender',
          desc: 'Prefers temperatures between 15 and 30 °C. Sensitive to freezes, particularly in containers.'
        },
        ar: {
          title: 'دافئ وحساس للصقيع',
          desc: 'تفضل درجات حرارة بين 15 و 30 درجة مئوية وهي حساسة للصقيع خاصة في الأصص.'
        }
      },
      humidity: {
        es: 'Tolera la humedad ambiental moderada. Es importante mantener una buena ventilación.',
        ca: 'Tolera la humitat moderada amb bona ventilació.',
        en: 'Tolerates moderate ambient humidity with good air movement.',
        ar: 'تتحمل الرطوبة الجوية المعتدلة مع ضرورة التهوية الجيدة.'
      },
      soil: {
        es: 'Sustrato fértil, ligeramente ácido o neutro y con excelente drenaje.',
        ca: 'Substrat fèrtil, lleugerament àcid o neutre i amb drenatge excel·lent.',
        en: 'Fertile, slightly acidic to neutral soil with superb drainage.',
        ar: 'تربة خصبة وحمضية قليلاً أو متعادلة مع تصريف مائي ممتاز.'
      }
    },
    characteristics: {
      leafType: {
        es: 'Hojas elípticas, coriáceas y lustrosas con peciolo alado',
        ca: 'Fulles el·líptiques, coriàcies i brillants',
        en: 'Elliptic, leathery, glossy green aromatic leaves',
        ar: 'أوراق إهليلجية جلدية الملمس ولامعة وذات رائحة طيبة'
      },
      flowerColor: {
        es: 'Flores de azahar blancas con envés purpúreo en capullo',
        ca: 'Flors de tarongina blanques molt oloroses',
        en: 'White blossom flowers with purple-tinted petal undersides',
        ar: 'أزهار زكية بيضاء مع مسحة بنفسجية في البراعم'
      }
    },
    toxicity: {
      isToxicToPets: true,
      isToxicToHumans: false,
      details: {
        es: 'Los aceites esenciales de hojas y piel pueden resultar irritantes o tóxicos para perros y gatos, especialmente en cantidades importantes. Los frutos también pueden provocar molestias digestivas.',
        ca: 'Els olis essencials de fulles i pell són tòxics per a gossos i gats.',
        en: 'Essential oils in leaves and peels can irritate or poison dogs and cats. Fruits can cause digestive discomfort.',
        ar: 'الزيوت العطرية في الأوراق والقشور قد تكون مسببة للتهيج والتسمم للكلاب والقطط.'
      }
    },
    commonUses: {
      es: 'Producción de limones, gastronomía, elaboración de bebidas, jardinería y cultivo ornamental.',
      ca: 'Producció de llimones, gastronomia, begudes i jardineria ornamental.',
      en: 'Lemon fruit production, culinary use, drinks and juices, and ornamental landscape planting.',
      ar: 'إنتاج الليمون، والطبخ، وإعداد المشروبات، وتزيين الحدائق والبساتين.'
    },
    curiosities: {
      es: [
        'En condiciones adecuadas, un limonero puede producir flores y frutos en diferentes etapas del año.',
        'La piel del limón concentra limoneno, un compuesto de gran valor aromático y antimicrobiano.'
      ],
      ca: [
        'En condicions òptimes, pot produir flors i fruits alhora en diferents èpoques de l\'any.'
      ],
      en: [
        'Under favorable conditions, lemon trees can flower and bear fruit simultaneously year-round.'
      ],
      ar: [
        'في الظروف المواتية يمكن لشجرة الليمون أن تحمل أزهاراً وثماراً في مراحل نمو مختلفة طوال العام.'
      ]
    }
  },

  lavanda: {
    id: 'lavanda',
    name: {
      es: 'Lavanda',
      ca: 'Espígol / Lavanda',
      en: 'Lavender',
      ar: 'خزامى / لافندر'
    },
    scientificName: 'Lavandula angustifolia',
    family: 'Lamiaceae',
    origin: {
      es: 'Región mediterránea',
      ca: 'Regió mediterrània',
      en: 'Mediterranean region',
      ar: 'حوض البحر الأبيض المتوسط'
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
      es: 'Exterior a pleno sol directo',
      ca: 'Exterior a ple sol directe',
      en: 'Outdoor full direct sunshine',
      ar: 'خارجي في شمس مباشرة كاملة'
    },
    description: {
      es: 'Arbusto aromático perenne originario de la región mediterránea. Presenta hojas estrechas de color verde grisáceo y flores violetas agrupadas en espigas.',
      ca: 'Arbust aromàtic perenne originari de la regió mediterrània. Fulles estretes verd grisenc i flors violàcies en espigues.',
      en: 'An aromatic evergreen subshrub native to the Mediterranean. Features narrow grayish-green leaves and violet blossoms grouped on elegant spikes.',
      ar: 'شجيرة عطرية معمرة موطنها منطقة البحر الأبيض المتوسط، ذات أوراق ضيقة رمادية مخضرة وأزهار بنفسجية متجمعة في سنابل.'
    },
    care: {
      light: {
        es: {
          title: 'Sol Directo y Abundante',
          desc: 'Necesita sol directo y abundante, preferiblemente unas 6-8 horas diarias.'
        },
        ca: {
          title: 'Sol Directe i Abundant',
          desc: 'Necessita sol directe i abundant, unes 6-8 hores diàries.'
        },
        en: {
          title: 'Abundant Direct Sun',
          desc: 'Requires abundant direct sunlight, preferably 6-8 hours daily.'
        },
        ar: {
          title: 'شمس مباشرة ووفيرة',
          desc: 'تحتاج إلى شمس مباشرة ووفيرة لمدة 6-8 ساعات يومياً على الأقل.'
        }
      },
      watering: {
        es: {
          title: 'Poca Agua y Riego Espaciado',
          desc: 'Necesita poca agua una vez establecida. Regar cuando el sustrato esté seco y reducir el riego durante los meses fríos.'
        },
        ca: {
          title: 'Poca Aigua i Reg Espaiat',
          desc: 'Necessita poca aigua un cop arrelada. Regar quan el terra sigui sec i reduir a l\'hivern.'
        },
        en: {
          title: 'Low Water Once Established',
          desc: 'Requires little water once established. Water only when dry; reduce in cold months.'
        },
        ar: {
          title: 'ري قليل ومتباعد',
          desc: 'تحتاج إلى كميات قليلة من الماء بعد تثبيتها، والري فقط عند جفاف التربة مع تقليله شتاءً.'
        }
      },
      temperature: {
        es: {
          title: 'Templada y Resistente al Frío',
          desc: 'Prefiere temperaturas templadas y soporta bien el calor moderado. Muchas variedades toleran el frío, aunque la resistencia depende de las condiciones de cultivo.'
        },
        ca: {
          title: 'Temperada i Resistent al Fred',
          desc: 'Prefereix temperatures temperades i suporta bé la calor i el fred segons el cultiu.'
        },
        en: {
          title: 'Temperate and Cold Tolerant',
          desc: 'Prefers warm to temperate climates and handles heat well. Many varieties tolerate cold depending on conditions.'
        },
        ar: {
          title: 'معتدلة ومقاومة للبرودة',
          desc: 'تفضل الأجواء المعتدلة وتتحمل الحرارة والبرودة المعتدلة حسب ظروف الزراعة.'
        }
      },
      humidity: {
        es: 'Prefiere ambientes secos o con humedad moderada. La humedad excesiva favorece los problemas de hongos.',
        ca: 'Prefereix ambients secs; l\'excés d\'humitat afavoreix els fongs.',
        en: 'Prefers dry environments or moderate humidity; excess moisture encourages fungal issues.',
        ar: 'تفضل الأجواء الجافة أو المعتدلة الرطوبة؛ فالرطوبة الزائدة تحفز الفطريات.'
      },
      soil: {
        es: 'Sustrato ligero, preferiblemente calcáreo o neutro, con excelente drenaje.',
        ca: 'Substrat lleuger, preferiblement calcari o neutre, amb excel·lent drenatge.',
        en: 'Light, well-draining, calcareous or neutral substrate.',
        ar: 'تربة خفيفة ومحايدة أو كلسية ذات تصريف مائي ممتاز.'
      }
    },
    characteristics: {
      leafType: {
        es: 'Hojas lineares estrechas, verde grisáceo y aroma alcanforado',
        ca: 'Fulles linears estretes, verd grisenc i aroma balsàmica',
        en: 'Narrow linear leaves, silvery-green with balsamic fragrance',
        ar: 'أوراق خطية ضيقة رمادية مخضرة ذات رائحة عطرية زكية'
      },
      flowerColor: {
        es: 'Espigas terminales violetas muy aromáticas',
        ca: 'Espigues florals d\'un lila violaci intens',
        en: 'Terminal violet-blue fragrant flower spikes',
        ar: 'سنابل طرفية بلون بنفسجي أزرق فواحة العبير'
      }
    },
    toxicity: {
      isToxicToPets: true,
      isToxicToHumans: false,
      details: {
        es: 'La lavanda puede provocar molestias digestivas si se ingiere en cantidades importantes. Su aceite esencial concentrado requiere especial precaución con las mascotas.',
        ca: 'Pot provocar molèsties digestives si s\'ingereix en quantitats grans. Precaució amb l\'oli essencial en mascotes.',
        en: 'Can cause digestive upset if consumed in large quantities. Concentrated essential oils require extreme caution around pets.',
        ar: 'قد تسبب اضطرابات معوية إن استُهلكت بكميات كبيرة، ويجب الحذر الشديد مع الزيوت المركزة حول الحيوانات الأليفة.'
      }
    },
    commonUses: {
      es: 'Jardinería ornamental, perfumería, producción de aceites esenciales y elaboración de productos aromáticos.',
      ca: 'Jardineria ornamental, perfumeria, olis essencials i productes aromàtics.',
      en: 'Ornamental landscaping, perfumery, essential oil production, and aromatic sachets.',
      ar: 'الزراعة التزيينية، وصناعة العطور، واستخلاص الزيوت الأساسية والمنتجات العطرية.'
    },
    curiosities: {
      es: [
        'Sus flores atraen abejas y otros insectos polinizadores, por lo que resulta beneficiosa para la biodiversidad del jardín.',
        'Las espigas florales secas repelen de forma natural las polillas de los armarios.'
      ],
      ca: [
        'Les seves flors atreuen abelles i pol·linitzadors, essent molt beneficiosa per a la biodiversitat.'
      ],
      en: [
        'Its blossoms attract honeybees and pollinators, greatly benefiting garden biodiversity.'
      ],
      ar: [
        'تجذب أزهارها النحل والملقحات الحشرية مما يعزز التنوع الحيوي في الحديقة.'
      ]
    }
  },

  poto: {
    id: 'poto',
    name: {
      es: 'Poto',
      ca: 'Pothos',
      en: 'Golden Pothos',
      ar: 'نبات البوتس'
    },
    scientificName: 'Epipremnum aureum',
    family: 'Araceae',
    origin: {
      es: 'Islas del Pacífico occidental',
      ca: 'Illes del Pacífic occidental',
      en: 'Western Pacific islands',
      ar: 'جزر المحيط الهادئ الغربية'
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
      ar: ['داخلي', 'منقي للهواء', 'متسلق أو متدلي', 'للمبتدئين', 'مقاوم']
    },
    size: {
      es: 'Tallos de 1 a 3 metros como colgante o trepadora',
      ca: 'Tiges d\'1 a 3 metres com a penjant',
      en: 'Vines 1 to 3 meters long as trailing or climber',
      ar: 'سيقان تمتد 1 إلى 3 أمتار كمتدلي أو متسلق'
    },
    location: {
      es: 'Interior con luz indirecta brillante o media',
      ca: 'Interior amb llum indirecta',
      en: 'Indoors with medium to bright indirect light',
      ar: 'داخل المنزل مع ضوء غير مباشر ساطع أو متوسط'
    },
    description: {
      es: 'Planta tropical trepadora originaria de las islas del Pacífico occidental. Destaca por sus hojas verdes, a menudo variegadas de amarillo o blanco, y por su capacidad de crecer como planta colgante o trepadora.',
      ca: 'Planta tropical enfiladissa de les illes del Pacífic occidental. Destaca per fulles verdes jaspiades de groc o blanc, penjant o enfiladissa.',
      en: 'A tropical climbing vine native to western Pacific islands. Known for glossy green leaves variegated with yellow or white, growing as a trailer or climber.',
      ar: 'نبات استوائي متسلق موطنه جزر المحيط الهادئ الغربية، يتميز بأوراقه الخضراء المبرقشة بالأصفر أو الأبيض وسهولة نموه كمتدلي أو متسلق.'
    },
    care: {
      light: {
        es: {
          title: 'Luz Indirecta Brillante o Media',
          desc: 'Prefiere luz indirecta brillante, aunque tolera condiciones de luz media. La falta de luz puede reducir la variegación.'
        },
        ca: {
          title: 'Llum Indirecta',
          desc: 'Llum indirecta brillant o mitjana. La poca llum redueix el jaspiat.'
        },
        en: {
          title: 'Bright to Medium Indirect',
          desc: 'Prefers bright indirect light, though tolerates medium light. Low light may reduce variegation.'
        },
        ar: {
          title: 'ضوء غير مباشر ساطع أو متوسط',
          desc: 'يفضل الضوء غير المباشر الساطع ويتحمل الإضاءة المتوسطة، مع ملاحظة أن قلة الضوء تقلل التبرقش.'
        }
      },
      watering: {
        es: {
          title: 'Riego al Secar el Sustrato Superior',
          desc: 'Regar cuando la parte superior del sustrato esté seca. Necesita menos agua durante el invierno y no tolera el encharcamiento.'
        },
        ca: {
          title: 'Reg quan la Part Superior és Seca',
          desc: 'Regar quan la capa superior sigui seca. Menys aigua a l\'hivern; sense entollaments.'
        },
        en: {
          title: 'Water When Topsoil Dries',
          desc: 'Water when the top layer of substrate feels dry. Needs less water during winter and never tolerates waterlogging.'
        },
        ar: {
          title: 'الري عند جفاف السطح',
          desc: 'الري عندما يجف السطح العلوي للتربة مع تقليل الماء شتاءً وتجنب تراكم المياه.'
        }
      },
      temperature: {
        es: {
          title: 'Cálido y sin Corrientes Frías',
          desc: 'Se desarrolla bien aproximadamente entre 18 y 29 °C. Evitar temperaturas inferiores a 10-12 °C.'
        },
        ca: {
          title: 'Càlid d\'Interior',
          desc: 'Creix bé entre 18 i 29 °C. Evitar temperatures per sota de 10-12 °C.'
        },
        en: {
          title: 'Warm Indoors',
          desc: 'Thrives between 18 and 29 °C. Keep away from temperatures below 10-12 °C.'
        },
        ar: {
          title: 'دافئ محمي من التيارات',
          desc: 'ينمو جيداً بين 18 و 29 درجة مئوية مع تجنب درجات الحرارة دون 10-12 مئوية.'
        }
      },
      humidity: {
        es: 'Prefiere humedad ambiental moderada, aunque puede adaptarse a ambientes interiores habituales.',
        ca: 'Prefereix humitat moderada i s\'adapta a interiors habituals.',
        en: 'Prefers moderate ambient humidity, adapting well to typical indoor conditions.',
        ar: 'يفضل رطوبة جوية معتدلة ويتكيف جيداً مع بيئة المنازل العادية.'
      },
      soil: {
        es: 'Sustrato universal aireado y bien drenado, con perlita o materiales que faciliten la circulación del aire.',
        ca: 'Substrat universal airejat i ben drenat amb perlita.',
        en: 'Aerated, well-draining potting mix with perlite or materials facilitating root aeration.',
        ar: 'تربة عامة مهواة وجيدة التصريف مع بيرلايت لتسهيل حركة الهواء حول الجذور.'
      }
    },
    characteristics: {
      leafType: {
        es: 'Hojas acorazonadas carnosas verde brillante con manchas crema o doradas',
        ca: 'Fulles cordiformes carnoses amb taques cremoses',
        en: 'Glossy, heart-shaped, fleshy leaves variegated with cream or yellow patterns',
        ar: 'أوراق قلبية الشكل لحمية خضراء لامعة ومبرقشة بلون كريمي أو ذهبي'
      }
    },
    toxicity: {
      isToxicToPets: true,
      isToxicToHumans: true,
      details: {
        es: 'Tóxico para perros y gatos por sus cristales insolubles de oxalato cálcico. Su ingestión puede causar irritación oral y molestias.',
        ca: 'Tòxic per a gossos i gats per oxalat càlcic insoluble. Causa irritació bucal.',
        en: 'Toxic to dogs and cats due to insoluble calcium oxalate crystals. Ingestion causes oral irritation and discomfort.',
        ar: 'سام للكلاب والقطط بسبب بلورات أوكسالات الكالسيوم غير القابلة للذوبان مسبباً تهيج الفم.'
      }
    },
    commonUses: {
      es: 'Decoración de interiores, cultivo en macetas colgantes y formación de paredes vegetales.',
      ca: 'Decoració d\'interiors, testos penjants i parets vegetals.',
      en: 'Indoor decoration, hanging planters, climbing stakes, and living green walls.',
      ar: 'تزيين المساحات الداخلية، والأحواض المعلقة، وجدران النباتات الطبيعية.'
    },
    curiosities: {
      es: [
        'En su hábitat natural puede desarrollar tallos trepadores muy largos y hojas mucho mayores que las habituales en interiores.',
        'Se propaga con increíble rapidez mediante esquejes de tallo colocados en agua.'
      ],
      ca: [
        'En hàbitat salvatge desenvolupa fulles gegants i tiges molt llargues.'
      ],
      en: [
        'In its wild habitat, vines can climb tree canopies and produce leaves nearly one meter long.'
      ],
      ar: [
        'في موطنه الطبيعي تنمو أوراقه لتصبح ضخمة للغاية مقارنة بالحجم المألوف داخل المنازل.'
      ]
    }
  },

  geranio: {
    id: 'geranio',
    name: {
      es: 'Geranio',
      ca: 'Gerani',
      en: 'Geranium',
      ar: 'إبرة الراعي / جيرانيوم'
    },
    scientificName: 'Pelargonium',
    family: 'Geraniaceae',
    origin: {
      es: 'Sur de África',
      ca: 'Sud d\'Àfrica',
      en: 'Southern Africa',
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
      en: ['Outdoor', 'Flowering', 'Balcony Classic', 'Hardy', 'Vibrant'],
      ar: ['خارجي', 'مزهر', 'شرفات', 'مقاوم', 'ألوان زاهية']
    },
    size: {
      es: '30 a 60 cm',
      ca: '30 a 60 cm',
      en: '30 to 60 cm',
      ar: '30 إلى 60 سم'
    },
    location: {
      es: 'Balcón o terraza a pleno sol',
      ca: 'Balcó o terrassa a ple sol',
      en: 'Sunny balcony or outdoor terrace',
      ar: 'شرفة أو حديقة في شمس كاملة'
    },
    description: {
      es: 'Grupo de plantas ornamentales originarias principalmente del sur de África. Muchas variedades presentan hojas aromáticas y flores de colores vivos, como rojo, rosa, blanco y violeta.',
      ca: 'Grup de plantes ornamentals del sud d\'Àfrica. Fulles aromàtiques i flors de colors vius com vermell, rosa, blanc i violeta.',
      en: 'A group of ornamental plants native mainly to southern Africa. Many varieties feature scented leaves and vibrant blossoms in red, pink, white, and violet.',
      ar: 'مجموعة نباتات تزيينية موطنها جنوب إفريقيا، تتميز بأوراق عطرية وأزهار زاهية بألوان الأحمر والوردي والأبيض والبنفسجي.'
    },
    care: {
      light: {
        es: {
          title: 'Luminoso y Soleado',
          desc: 'Prefiere lugares luminosos y soleados. En zonas muy cálidas puede agradecer algo de sombra durante las horas centrales.'
        },
        ca: {
          title: 'Lluminós i Assolellat',
          desc: 'Prefereix llocs lluminosos i assolellats. Ombra lleugera a les hores punta de calor.'
        },
        en: {
          title: 'Bright and Sunny',
          desc: 'Prefers bright sunny spots. In very hot climates, it benefits from light shade during midday hours.'
        },
        ar: {
          title: 'مضيء ومشمس',
          desc: 'يفضل الأماكن المشمسة المضيئة ويستحسن توفير ظل خفيف في ساعات الظهيرة الشديدة.'
        }
      },
      watering: {
        es: {
          title: 'Riego Moderado en Sustrato',
          desc: 'Regar de forma moderada, dejando que la superficie del sustrato se seque entre riegos. Evitar el agua acumulada en el plato.'
        },
        ca: {
          title: 'Reg Moderat',
          desc: 'Reg moderat deixant assecar la superfície entre regs. Evitar aigua al plat.'
        },
        en: {
          title: 'Moderate Watering',
          desc: 'Water moderately, allowing the surface soil to dry out between waterings. Avoid standing water in saucers.'
        },
        ar: {
          title: 'ري معتدل',
          desc: 'الري باعتدال وترك سطح التربة يجف بين الريات وتجنب ركود الماء في الصحن.'
        }
      },
      temperature: {
        es: {
          title: 'Clima Templado',
          desc: 'Crece bien aproximadamente entre 15 y 25 °C. Es sensible a las heladas.'
        },
        ca: {
          title: 'Clima Temperat',
          desc: 'Creix bé entre 15 i 25 °C. Sensible a les glaçades.'
        },
        en: {
          title: 'Temperate Climate',
          desc: 'Grows well between 15 and 25 °C. Sensitive to freezes and frost.'
        },
        ar: {
          title: 'مناخ معتدل',
          desc: 'ينمو جيداً بين 15 و 25 درجة مئوية وهو حساس للصقيع.'
        }
      },
      humidity: {
        es: 'Prefiere humedad ambiental moderada y buena ventilación.',
        ca: 'Prefereix humitat moderada i bona ventilació.',
        en: 'Prefers moderate ambient humidity and good ventilation.',
        ar: 'يفضل رطوبة جوية معتدلة وتهوية جيدة.'
      },
      soil: {
        es: 'Sustrato universal fértil, ligero y con buen drenaje.',
        ca: 'Substrat universal fèrtil, lleuger i amb bon drenatge.',
        en: 'Fertile, light universal potting soil with effective drainage.',
        ar: 'تربة عامة خصبة وخفيفة وذات تصريف جيد.'
      }
    },
    characteristics: {
      leafType: {
        es: 'Hojas redondeadas y festoneadas con ribete zonal oscuro muy fragante',
        ca: 'Fulles arrodonides amb anell fosc',
        en: 'Rounded, scalloped leaves often showing a darker central zone ring',
        ar: 'أوراق مستديرة متموجة الأطراف ذات هالة داكنة ورائحة عطرية'
      },
      flowerColor: {
        es: 'Racimos de flores en rojo vivo, rosa, blanco y violeta',
        ca: 'Raïms de flors en vermell, rosa, blanc i violeta',
        en: 'Dense flower clusters in red, pink, white, salmon, and purple',
        ar: 'أزهار في عناقيد زاهية باللون الأحمر والوردي والأبيض والبنفسجي'
      }
    },
    toxicity: {
      isToxicToPets: true,
      isToxicToHumans: false,
      details: {
        es: 'Algunas especies de Pelargonium pueden resultar tóxicas para perros y gatos si se ingieren, provocando molestias digestivas.',
        ca: 'Pot ser tòxic per a gossos i gats si s\'ingereix.',
        en: 'Certain Pelargonium species can be toxic to dogs and cats if chewed, leading to gastrointestinal irritation.',
        ar: 'بعض أنواعه قد تكون سامة للكلاب والقطط وتسبب اضطرابات معوية عند ابتلاعها.'
      }
    },
    commonUses: {
      es: 'Jardinería ornamental, decoración de balcones, terrazas y jardines.',
      ca: 'Jardineria ornamental, balcons, terrasses i parterres.',
      en: 'Ornamental gardening, balcony and terrace displays, and garden beds.',
      ar: 'أغراض الزينة وتجميل الشرفات والباحات والحدائق المنزلية.'
    },
    curiosities: {
      es: [
        'Existen numerosas variedades de geranios, con diferencias importantes en la forma de las hojas, el aroma y el color de las flores.',
        'La retirada periódica de flores marchitas desde su pedúnculo multiplica la floración continua.'
      ],
      ca: [
        'Hi ha moltes varietats amb diferències en fulles, aroma i colors florals.'
      ],
      en: [
        'Hundreds of cultivars exist with remarkable variations in leaf shape, essential oils, and bloom coloring.'
      ],
      ar: [
        'توجد مئات الأصناف المتنوعة التي تختلف في شكل الأوراق ورائحتها وألوان أزهارها.'
      ]
    }
  },

  'aloe vera': {
    id: 'aloe-vera',
    name: {
      es: 'Aloe vera',
      ca: 'Àloe vera',
      en: 'Aloe Vera',
      ar: 'صبار الألوفيرا'
    },
    scientificName: 'Aloe vera',
    family: 'Asphodelaceae',
    origin: {
      es: 'Península arábiga',
      ca: 'Península aràbiga',
      en: 'Arabian Peninsula',
      ar: 'شبه الجزيرة العربية'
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
      ar: ['عصاري', 'طبي', 'ري قليل', 'سهل العناية', 'للعناية بالبشرة']
    },
    size: {
      es: '40 a 70 cm',
      ca: '40 a 70 cm',
      en: '40 to 70 cm',
      ar: '40 إلى 70 سم'
    },
    location: {
      es: 'Interior muy iluminado o exterior protegido',
      ca: 'Interior molt il·luminat o exterior protegit',
      en: 'Very bright indoor spot or sheltered sunny patio',
      ar: 'مكان داخلي غني بالإضاءة أو شرفة مشمسة ومحمية'
    },
    description: {
      es: 'Planta suculenta perenne originaria de la península arábiga. Presenta hojas carnosas dispuestas en roseta, con bordes dentados y un interior gelatinoso.',
      ca: 'Planta suculenta perenne originària de la península aràbiga. Fulles carnoses en roseta amb vores dentades i interior gelatinós.',
      en: 'A perennial succulent plant native to the Arabian Peninsula. Displays fleshy leaves arranged in rosettes, serrated margins, and a clear gel-filled interior.',
      ar: 'نبات عصاري معمر موطنه شبه الجزيرة العربية، أوراقه لحمية سميكة تنتظم في شكل وردة قاعدية ذات حواف مسننة وقلب هلامي شفاف.'
    },
    care: {
      light: {
        es: {
          title: 'Mucha Luz Natural',
          desc: 'Necesita mucha luz natural y puede adaptarse al sol directo si se acostumbra gradualmente. Evitar cambios bruscos de exposición.'
        },
        ca: {
          title: 'Molta Llum Natural',
          desc: 'Necessita molta llum natural i s\'adapta al sol directe gradualment.'
        },
        en: {
          title: 'Ample Natural Light',
          desc: 'Requires abundant natural light and acclimates to direct sun gradually. Avoid abrupt exposure changes.'
        },
        ar: {
          title: 'ضوء طبيعي وفير',
          desc: 'تحتاج إلى ضوء طبيعي وفير وتتكيف مع الشمس المباشرة تدريجياً مع تجنب التغيرات المفاجئة.'
        }
      },
      watering: {
        es: {
          title: 'Riego Escaso y Espaciado',
          desc: 'Regar de forma escasa. Esperar a que el sustrato se seque completamente antes de volver a regar. Reducir considerablemente el riego durante el invierno.'
        },
        ca: {
          title: 'Reg Escàs',
          desc: 'Regar de forma escassa. Esperar que el substrat sigui ben sec. Reduir molt a l\'hivern.'
        },
        en: {
          title: 'Infrequent Sparse Watering',
          desc: 'Water sparingly. Allow soil to dry completely before re-watering. Reduce substantially in winter.'
        },
        ar: {
          title: 'ري شحيح ومتباعد',
          desc: 'الري بكميات قليلة بعد جفاف التربة تماماً مع تقليله كثيراً في أشهر الشتاء.'
        }
      },
      temperature: {
        es: {
          title: 'Cálido y Sensible a Heladas',
          desc: 'Prefiere temperaturas aproximadas de 18 a 27 °C. Es sensible a las heladas y al frío prolongado.'
        },
        ca: {
          title: 'Càlid',
          desc: 'Prefereix de 18 a 27 °C. Sensible a glaçades i fred continuat.'
        },
        en: {
          title: 'Warm & Cold Sensitive',
          desc: 'Prefers temperatures between 18 and 27 °C. Sensitive to freezing and prolonged chilling.'
        },
        ar: {
          title: 'دافئ وحساس للصقيع',
          desc: 'تفضل درجات حرارة بين 18 و 27 درجة مئوية وهي حساسة للصقيع والبرد الطويل.'
        }
      },
      humidity: {
        es: 'Prefiere ambientes secos o con humedad ambiental moderada.',
        ca: 'Prefereix ambients secs o moderats.',
        en: 'Prefers dry environments or moderate ambient humidity.',
        ar: 'تفضل الأجواء الجافة أو المعتدلة الرطوبة.'
      },
      soil: {
        es: 'Sustrato específico para cactus y suculentas, con abundante material mineral y drenaje excelente.',
        ca: 'Substrat específic per a cactus i suculentes amb mineral i bon drenatge.',
        en: 'Specialized cactus and succulent soil mix rich in mineral grit with superb drainage.',
        ar: 'تربة خاصة بالصبار والعصاريات غنية بالمواد المعدنية وذات تصريف ممتاز.'
      }
    },
    characteristics: {
      leafType: {
        es: 'Hojas carnosas y erectas verde grisáceo con dientes marginales y gel mucilaginoso',
        ca: 'Fulles carnoses i erectes amb dents marginals i gel',
        en: 'Erect, succulent spear leaves with soft prickly teeth and clear inner gel',
        ar: 'أوراق رمحية لحمية سميكة ذات أسنان جانبية وهلام داخلي غني'
      }
    },
    toxicity: {
      isToxicToPets: true,
      isToxicToHumans: true,
      details: {
        es: 'La capa amarillenta situada bajo la piel contiene aloína y puede ser tóxica si se ingiere. También puede resultar tóxica para perros y gatos.',
        ca: 'La capa groguenca sota la pell conté aloïna tòxica si s\'ingereix. Tòxica també per a mascotes.',
        en: 'The yellowish latex layer beneath the rind contains aloin, which is toxic when ingested. Toxic to dogs and cats.',
        ar: 'تحتوي الطبقة الصفراء أسفل القشرة على مادة الألوين السامة عند البلع، وتعتبر سامة للقطط والكلاب.'
      }
    },
    commonUses: {
      es: 'Planta ornamental y fuente de ingredientes utilizados en productos cosméticos. No debe recomendarse su ingestión como tratamiento medicinal.',
      ca: 'Planta ornamental i ingredients per a productes cosmètics. No recomanada per a ingestió medicinal.',
      en: 'Ornamental houseplant and source of ingredients for topical cosmetics. Ingestion as medicinal treatment is not recommended.',
      ar: 'نبات زينة ومصدر لمكونات مستحضرات التجميل الموضعية، مع عدم التوصية ببلعه كعلاج طبي.'
    },
    curiosities: {
      es: [
        'Sus hojas almacenan agua en forma de gel, una adaptación que le permite sobrevivir en ambientes áridos.',
        'Produce hijuelos basales que permiten multiplicarla de forma rápida y sencilla.'
      ],
      ca: [
        'Les seves fulles emmagatzemen aigua en forma de gel per sobreviure a la sequera.'
      ],
      en: [
        'Leaves store water in dense mucilaginous gel, a specialized adaptation for thriving in arid regions.'
      ],
      ar: [
        'تخزن أوراقها الماء على شكل هلام كثيف كآلية تكيف مذهلة للبقاء في المناطق الجافة.'
      ]
    }
  }
};

/**
 * Normaliza texto y resuelve la clave canónica de una de las 10 especies de Teachable Machine.
 */
export function matchTeachableSpeciesKey(classNameOrKey: string): string | null {
  if (!classNameOrKey || typeof classNameOrKey !== 'string') return null;

  const raw = classNameOrKey.trim();
  const normalized = raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  if (normalized.includes('girasol') || normalized.includes('gira-sol') || normalized.includes('sunflower') || normalized.includes('helianthus') || raw.includes('دوار الشمس')) return 'girasol';
  if (normalized.includes('cactus') || normalized.includes('cactaceae') || raw.includes('صبار')) return 'cactus';
  if (normalized.includes('albahaca') || normalized.includes('alfabrega') || normalized.includes('basil') || normalized.includes('ocimum') || raw.includes('ريحان')) return 'albahaca';
  if (normalized.includes('hierbabuena') || normalized.includes('herba-sana') || normalized.includes('spearmint') || normalized.includes('mentha spicata') || raw.includes('نعناع')) return 'hierbabuena';
  if (normalized.includes('margarita') || normalized.includes('margarida') || normalized.includes('daisy') || normalized.includes('bellis') || raw.includes('أقحوان')) return 'margarita';
  if (normalized.includes('limonero') || normalized.includes('llimoner') || normalized.includes('lemon') || normalized.includes('citrus') || raw.includes('ليمون')) return 'limonero';
  if (normalized.includes('lavanda') || normalized.includes('espigol') || normalized.includes('lavender') || normalized.includes('lavandula') || raw.includes('خزامى') || raw.includes('لافندر')) return 'lavanda';
  if (normalized.includes('poto') || normalized.includes('potus') || normalized.includes('pothos') || normalized.includes('escindaps') || normalized.includes('epipremnum') || raw.includes('بوتس')) return 'poto';
  if (normalized.includes('geranio') || normalized.includes('gerani') || normalized.includes('geranium') || normalized.includes('pelargonium') || raw.includes('جيرانيوم') || raw.includes('إبرة الراعي')) return 'geranio';
  if (normalized.includes('aloe') || normalized.includes('vera') || raw.includes('ألوفيرا')) return 'aloe vera';

  return null;
}

/**
 * Busca y construye una ficha PlantInfo adaptada al idioma actual
 * a partir del nombre o clave de clase de Teachable Machine.
 */
export function getTeachablePlantInfo(
  classNameOrKey: string,
  language: LanguageCode = 'es',
  confidencePercentage: number = 90
): PlantInfo | null {
  const matchedKey = matchTeachableSpeciesKey(classNameOrKey);

  if (!matchedKey || !TEACHABLE_BOTANICAL_PROFILES[matchedKey]) {
    return null;
  }

  const p = TEACHABLE_BOTANICAL_PROFILES[matchedKey];
  const langKey: LanguageCode = ['es', 'ca', 'en', 'ar'].includes(language) ? language : 'es';

  return {
    id: p.id,
    name: p.name[langKey] || p.name.es,
    scientificName: p.scientificName,
    category: p.category[langKey] || p.category.es,
    tags: p.tags[langKey] || p.tags.es,
    family: p.family,
    origin: p.origin[langKey] || p.origin.es,
    naturalHabitat: p.naturalHabitat ? (p.naturalHabitat[langKey] || p.naturalHabitat.es) : undefined,
    plantType: p.plantType ? (p.plantType[langKey] || p.plantType.es) : undefined,
    lifeCycle: p.lifeCycle ? (p.lifeCycle[langKey] || p.lifeCycle.es) : undefined,
    size: p.size[langKey] || p.size.es,
    location: p.location[langKey] || p.location.es,
    description: p.description[langKey] || p.description.es,
    care: {
      light: p.care.light[langKey] || p.care.light.es,
      watering: p.care.watering[langKey] || p.care.watering.es,
      temperature: p.care.temperature[langKey] || p.care.temperature.es,
      humidity: p.care.humidity ? (p.care.humidity[langKey] || p.care.humidity.es) : undefined,
      soil: p.care.soil ? (p.care.soil[langKey] || p.care.soil.es) : undefined
    },
    commonUses: p.commonUses ? (p.commonUses[langKey] || p.commonUses.es) : undefined,
    toxicity: p.toxicity ? {
      isToxicToPets: p.toxicity.isToxicToPets,
      isToxicToHumans: p.toxicity.isToxicToHumans,
      details: p.toxicity.details[langKey] || p.toxicity.details.es
    } : undefined,
    characteristics: {
      approximateHeight: p.characteristics.approximateHeight
        ? (p.characteristics.approximateHeight[langKey] || p.characteristics.approximateHeight.es)
        : (p.size[langKey] || p.size.es),
      leafColor: p.characteristics.leafColor
        ? (p.characteristics.leafColor[langKey] || p.characteristics.leafColor.es)
        : undefined,
      leafType: p.characteristics.leafType[langKey] || p.characteristics.leafType.es,
      flowerColor: p.characteristics.flowerColor ? (p.characteristics.flowerColor[langKey] || p.characteristics.flowerColor.es) : undefined,
      plantingSeason: p.characteristics.plantingSeason
        ? (p.characteristics.plantingSeason[langKey] || p.characteristics.plantingSeason.es)
        : undefined
    },
    curiosities: p.curiosities[langKey] || p.curiosities.es,
    imageUrl: '',
    isPlant: true,
    isCertain: true,
    confidencePercentage
  };
}

/**
 * Construye datos completos para las herramientas de Cuidados (Medidor de luz,
 * Calculador de riego, Condiciones ideales y Guía de cuidados) en el idioma solicitado.
 */
export function getSpeciesCareToolsData(classNameOrKey: string, language: LanguageCode = 'es') {
  const matchedKey = matchTeachableSpeciesKey(classNameOrKey);
  if (!matchedKey || !TEACHABLE_BOTANICAL_PROFILES[matchedKey]) {
    return null;
  }

  const p = TEACHABLE_BOTANICAL_PROFILES[matchedKey];
  const langKey: LanguageCode = ['es', 'ca', 'en', 'ar'].includes(language) ? language : 'es';
  const name = p.name[langKey] || p.name.es;

  if (p.careTools) {
    const lm = p.careTools.lightMeter[langKey] || p.careTools.lightMeter.es;
    const wc = p.careTools.wateringCalc[langKey] || p.careTools.wateringCalc.es;
    const ic = p.careTools.idealConditions[langKey] || p.careTools.idealConditions.es;
    const cg = p.careTools.careGuide[langKey] || p.careTools.careGuide.es;

    return {
      id: p.id,
      plantName: name,
      scientificName: p.scientificName,
      description: p.description[langKey] || p.description.es,
      lightMeter: lm,
      wateringCalc: wc,
      idealConditions: ic,
      careGuide: cg
    };
  }

  // Fallback estructurado a partir de SpeciesProfile para especies aún pendientes de ampliar
  const lightCare = p.care.light[langKey] || p.care.light.es;
  const waterCare = p.care.watering[langKey] || p.care.watering.es;
  const tempCare = p.care.temperature[langKey] || p.care.temperature.es;
  const humidityText = (p.care.humidity?.[langKey] || p.care.humidity?.es || '').trim();
  const soilText = (p.care.soil?.[langKey] || p.care.soil?.es || '').trim();
  const toxicityText = (p.toxicity?.details?.[langKey] || p.toxicity?.details?.es || '').trim();

  return {
    id: p.id,
    plantName: name,
    scientificName: p.scientificName,
    description: p.description[langKey] || p.description.es,
    lightMeter: {
      hoursOfLight: matchedKey === 'poto' ? '4-6 h/día' : '5-7 h/día',
      exposureType: lightCare.title,
      adequateIntensity: '2.500-15.000 lux',
      recommendation: lightCare.desc
    },
    wateringCalc: {
      wateringFrequency: waterCare.title,
      wateringAmount: '150-400 ml',
      recommendation: waterCare.desc
    },
    idealConditions: {
      temperature: tempCare.desc,
      humidity: humidityText,
      light: lightCare.desc,
      soil: soilText,
      watering: waterCare.desc,
      summary: p.location[langKey] || p.location.es
    },
    careGuide: {
      light: {
        requirement: lightCare.title,
        placement: lightCare.desc
      },
      watering: {
        frequency: waterCare.title,
        amount: '150-400 ml',
        tips: waterCare.desc
      },
      temperature: {
        ideal: tempCare.desc
      },
      humidity: {
        percentage: humidityText,
        advice: p.location[langKey] || p.location.es
      },
      soil: {
        type: soilText,
        drainage: soilText
      },
      fertilizer: {
        frequency: langKey === 'en' ? 'Every 4 weeks during spring and summer.' : langKey === 'ca' ? 'Cada 4 setmanes a la primavera i estiu.' : langKey === 'ar' ? 'كل 4 أسابيع في الربيع والصيف.' : 'Cada 4 semanas en primavera y verano.',
        type: langKey === 'en' ? 'Balanced plant fertilizer.' : langKey === 'ca' ? 'Fertilitzant equilibrat.' : langKey === 'ar' ? 'سماد نباتي متوازن.' : 'Fertilizante equilibrado.'
      },
      pruning: {
        season: langKey === 'en' ? 'Remove dry leaves and spent blooms.' : langKey === 'ca' ? 'Retirar fulles seques i flors marcides.' : langKey === 'ar' ? 'إزالة الأوراق الجافة والأزهار الذابلة.' : 'Retirar hojas secas y flores marchitas.',
        technique: langKey === 'en' ? 'Use clean shears.' : langKey === 'ca' ? 'Utilitzar tisores netes.' : langKey === 'ar' ? 'استخدام مقص نظيف.' : 'Utilizar tijeras limpias.'
      },
      seasonalAdvice: {
        spring: lightCare.desc,
        summer: waterCare.desc,
        autumn: tempCare.desc,
        winter: tempCare.desc
      },
      commonIssues: p.curiosities[langKey] || p.curiosities.es,
      precautions: toxicityText
    }
  };
}

export const FEATURED_ITEMS: PlantInfo[] = [];
