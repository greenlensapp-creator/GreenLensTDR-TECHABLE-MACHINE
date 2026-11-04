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

export interface SpeciesProfile {
  id: string;
  name: Record<LanguageCode, string>;
  scientificName: string;
  family: string;
  origin: Record<LanguageCode, string>;
  category: Record<LanguageCode, string>;
  tags: Record<LanguageCode, string[]>;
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
    leafType: Record<LanguageCode, string>;
    flowerColor?: Record<LanguageCode, string>;
  };
  toxicity?: {
    isToxicToPets: boolean;
    isToxicToHumans?: boolean;
    details: Record<LanguageCode, string>;
  };
  commonUses?: Record<LanguageCode, string>;
  curiosities: Record<LanguageCode, string[]>;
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
      es: 'América del Norte',
      ca: 'Amèrica del Nord',
      en: 'North America',
      ar: 'أمريكا الشمالية'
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
      en: 'Outdoor in full sun',
      ar: 'خارجي في شمس كاملة'
    },
    description: {
      es: 'Planta herbácea anual originaria de América del Norte. Destaca por su gran inflorescencia amarilla y su capacidad de orientar las hojas jóvenes y la inflorescencia hacia el sol durante determinadas etapas de su desarrollo.',
      ca: 'Planta herbàcia anual originària d\'Amèrica del Nord. Destaca per la seva gran inflorescència groga i la seva capacitat d\'orientar fulles i flors cap al sol.',
      en: 'An annual herbaceous plant native to North America. Renowned for its large yellow inflorescence and youthful heliotropic sun tracking.',
      ar: 'نبات عشبي سنوي موطنه أمريكا الشمالية، يتميز بنورته الصفراء الكبيرة وتتبعه للشمس في مراحل نموه الأولى.'
    },
    care: {
      light: {
        es: {
          title: 'Exposición Solar Directa',
          desc: 'Necesita exposición solar directa y abundante. Se desarrolla mejor con unas 6-8 horas de sol al día.'
        },
        ca: {
          title: 'Exposició Solar Directa',
          desc: 'Necessita exposició solar directa i abundant. Es desenvolupa millor amb unes 6-8 hores de sol al dia.'
        },
        en: {
          title: 'Direct Sun Exposure',
          desc: 'Requires abundant direct sun exposure. Thrives with 6-8 hours of direct sunshine daily.'
        },
        ar: {
          title: 'شمس مباشرة ووفيرة',
          desc: 'يحتاج إلى شمس مباشرة وفيرة وينمو بشكل أفضل مع 6-8 ساعات شمس يومياً.'
        }
      },
      watering: {
        es: {
          title: 'Riegos Regulares',
          desc: 'Necesita riegos regulares, especialmente durante el crecimiento y la floración. Mantener el suelo ligeramente húmedo sin provocar encharcamientos.'
        },
        ca: {
          title: 'Rega Regulars',
          desc: 'Necessita regs regulars, especialment durant el creixement i la floració. Mantenir el sòl lleugerament humit sense entollar.'
        },
        en: {
          title: 'Regular Watering',
          desc: 'Requires regular watering, especially during growth and flowering. Keep soil slightly moist without waterlogging.'
        },
        ar: {
          title: 'ري منتظم',
          desc: 'يحتاج إلى ري منتظم خلال النمو والإزهار مع الحفاظ على رطوبة التربة دون إغراق.'
        }
      },
      temperature: {
        es: {
          title: 'Templada y Cálida',
          desc: 'Prefiere temperaturas templadas y cálidas, aproximadamente entre 18 y 30 °C. Es sensible a las heladas.'
        },
        ca: {
          title: 'Temperada i Càlida',
          desc: 'Prefereix temperatures temperades i càlides, entre 18 i 30 °C. És sensible a les glaçades.'
        },
        en: {
          title: 'Warm & Temperate',
          desc: 'Prefers mild to warm temperatures between 18 and 30 °C. Sensitive to frost.'
        },
        ar: {
          title: 'دافئة ومعتدلة',
          desc: 'تفضل درجات حرارة بين 18 و 30 درجة مئوية وهي حساسة للصقيع.'
        }
      },
      humidity: {
        es: 'Tolera diferentes niveles de humedad ambiental. Es importante evitar el exceso de humedad en el suelo.',
        ca: 'Tolera diferents nivells d\'humitat ambiental. Cal evitar l\'excés d\'humitat a terra.',
        en: 'Tolerates various ambient humidity levels. Avoid excess moisture in the soil.',
        ar: 'تتحمل مستويات رطوبة جوية مختلفة مع تجنب الرطوبة الزائدة في التربة.'
      },
      soil: {
        es: 'Suelo fértil, profundo y bien drenado, preferiblemente rico en materia orgánica.',
        ca: 'Sòl fèrtil, profund i ben drenat, ric en matèria orgànica.',
        en: 'Fertile, deep, and well-draining soil, rich in organic matter.',
        ar: 'تربة خصبة وعميقة وجيدة التصريف وغنية بالمواد العضوية.'
      }
    },
    characteristics: {
      leafType: {
        es: 'Hojas anchas, alternas y acorazonadas con vellosidad',
        ca: 'Fulles amples, alternes i cordiformes amb borrissol',
        en: 'Broad, alternate, heart-shaped rough leaves',
        ar: 'أوراق عريضة على شكل قلب وخشنة الملمس'
      },
      flowerColor: {
        es: 'Gran inflorescencia amarilla con centro pardo',
        ca: 'Gran inflorescència groga amb centre marró',
        en: 'Large yellow head with brown central disc',
        ar: 'نورة صفراء كبيرة مع مركز بني'
      }
    },
    toxicity: {
      isToxicToPets: false,
      isToxicToHumans: false,
      details: {
        es: 'No se considera una planta tóxica para perros y gatos. Las semillas son comestibles para las personas cuando están preparadas adecuadamente.',
        ca: 'No es considera una planta tòxica per a gossos i gats. Les llavors són comestibles per a les persones.',
        en: 'Not considered toxic to dogs and cats. Seeds are edible and nutritious for humans.',
        ar: 'لا يعتبر ساماً للقطط والكلاب. بذوره صالحة للأكل عند تحضيرها بشكل مناسب.'
      }
    },
    commonUses: {
      es: 'Planta ornamental, producción de semillas comestibles y obtención de aceite de girasol.',
      ca: 'Planta ornamental, producció de llavors comestibles i obtenció d\'oli de gira-sol.',
      en: 'Ornamental plant, edible seed production, and sunflower oil extraction.',
      ar: 'نبات زينة، وإنتاج البذور الصالحة للأكل، واستخراج زيت دوار الشمس.'
    },
    curiosities: {
      es: [
        'Los girasoles jóvenes pueden presentar heliotropismo, siguiendo el movimiento del sol durante el día.',
        'Los patrones de sus semillas siguen matemáticamente las espirales de la serie de Fibonacci.',
        'Se utiliza en proyectos de fitorremediación para descontaminar suelos agrícolas.'
      ],
      ca: [
        'Els gira-sols joves poden presentar heliotropisme, seguint el moviment del sol durant el dia.',
        'Les llavors formen patrons basats en la seqüència de Fibonacci.'
      ],
      en: [
        'Young sunflowers exhibit heliotropism, tracking the sun from east to west throughout the day.',
        'Seed patterns follow the mathematical Fibonacci sequence.'
      ],
      ar: [
        'تتبع نباتات دوار الشمس اليافعة حركة الشمس من الشرق إلى الغرب يومياً.',
        'تترتب بذوره وفق متتالية فيبوناتشي الهندسية الطبيعية.'
      ]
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
      es: 'Continente americano',
      ca: 'Continent americà',
      en: 'The Americas',
      ar: 'القارة الأمريكية'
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
      es: '10 cm a más de 1 metro (según especie)',
      ca: '10 cm a més d\'1 metre (segons espècie)',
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
      es: 'Grupo de plantas suculentas originarias principalmente del continente americano. Sus tallos suelen almacenar agua y muchas especies presentan espinas que sustituyen funcionalmente a las hojas.',
      ca: 'Grup de plantes suculentes originàries principalment del continent americà. Les seves tiges emmagatzemen aigua i les espines substitueixen les fulles.',
      en: 'A group of succulent plants native primarily to the Americas. Their stems store water, and many species bear protective spines replacing leaves.',
      ar: 'مجموعة من النباتات العصارية موطنها الأصلي القارة الأمريكية، تخزن الماء في سيقانها وتحمل أشواكاً واقية تحل محل الأوراق.'
    },
    care: {
      light: {
        es: {
          title: 'Mucha Luz y Sol',
          desc: 'La mayoría necesita mucha luz y algunas especies toleran el sol directo. La exposición debe adaptarse a la especie concreta.'
        },
        ca: {
          title: 'Molta Llum i Sol',
          desc: 'La majoria necessita molta llum i algunes toleren sol directe adaptat a l\'espècie.'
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
          title: 'Riego Abundante pero Espaciado',
          desc: 'Regar abundantemente pero con poca frecuencia, dejando que el sustrato se seque completamente antes del siguiente riego. Reducir considerablemente el riego durante el invierno.'
        },
        ca: {
          title: 'Reg Abundant però Espaiat',
          desc: 'Regar abundantment amb poca freqüència, deixant assecar del tot el substrat abans del següent reg. Reduir molt a l\'hivern.'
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
          title: 'Cálido y Ventilado',
          desc: 'Muchas especies se desarrollan bien entre 18 y 30 °C. La resistencia al frío varía mucho según el cactus.'
        },
        ca: {
          title: 'Càlid i Ventilat',
          desc: 'Moltes espècies creixen bé entre 18 i 30 °C. La resistència al fred varia segons l\'espècie.'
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
        es: 'Generalmente prefieren ambientes secos o con humedad moderada y buena ventilación.',
        ca: 'Prefereixen ambients secs o amb humitat moderada i bona ventilació.',
        en: 'Generally prefer dry environments or moderate humidity with good ventilation.',
        ar: 'تفضل عموماً الأجواء الجافة أو المعتدلة الرطوبة مع تهوية ممتازة.'
      },
      soil: {
        es: 'Sustrato mineral muy drenante, específico para cactus, con arena gruesa, piedra pómez o perlita.',
        ca: 'Substrat mineral molt drenant, específic per a cactus, amb sorra gruixuda o perlita.',
        en: 'Highly draining mineral substrate formulated for cacti with coarse sand, pumice, or perlite.',
        ar: 'تربة معدنية عالية التصريف خاصة بالصبار مضاف إليها رمل خشن أو بيرلايت.'
      }
    },
    characteristics: {
      leafType: {
        es: 'Espinas modificadas organizadas en areolas con fotosíntesis caulinar',
        ca: 'Espines modificades en arèoles amb fotosíntesi a la tija',
        en: 'Modified spines growing from areoles; stem carries out photosynthesis',
        ar: 'أشواك متحورة نامية من هالات خاصة مع تمثيل ضوئي عبر الساق'
      }
    },
    toxicity: {
      isToxicToPets: true,
      isToxicToHumans: false,
      details: {
        es: 'La toxicidad depende de la especie. Algunos cactus presentan espinas que pueden causar lesiones; no se debe asumir que todos son seguros para mascotas.',
        ca: 'La toxicitat depèn de l\'espècie. Les espines poden causar ferides mecàniques; vigilar amb animals de companyia.',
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
        'Los cactus pueden almacenar grandes cantidades de agua en sus tejidos para sobrevivir a periodos prolongados de sequía.',
        'Utilizan el metabolismo ácido de las crasuláceas (CAM) para abrir estomas de noche y reducir la transpiración.'
      ],
      ca: [
        'Poden emmagatzemar grans quantitats d\'aigua als teixits per sobreviure a la sequera.'
      ],
      en: [
        'Cacti store massive reserves of water in their succulent stem tissues to withstand prolonged drought.'
      ],
      ar: [
        'تستطيع نباتات الصبار تخزين كميات هائلة من الماء في أنسجتها للبقاء خلال فترات الجفاف الطويلة.'
      ]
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
 * Busca y construye una ficha PlantInfo adaptada al idioma actual
 * a partir del nombre o clave de clase de Teachable Machine.
 */
export function getTeachablePlantInfo(
  classNameOrKey: string,
  language: LanguageCode = 'es',
  confidencePercentage: number = 90
): PlantInfo | null {
  if (!classNameOrKey) return null;

  const normalized = classNameOrKey
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  let matchedKey: string | null = null;

  if (normalized.includes('girasol') || normalized.includes('sunflower')) matchedKey = 'girasol';
  else if (normalized.includes('cactus')) matchedKey = 'cactus';
  else if (normalized.includes('albahaca') || normalized.includes('alfabrega') || normalized.includes('basil')) matchedKey = 'albahaca';
  else if (normalized.includes('hierbabuena') || normalized.includes('herba-sana') || normalized.includes('menta') || normalized.includes('spearmint')) matchedKey = 'hierbabuena';
  else if (normalized.includes('margarita') || normalized.includes('margarida') || normalized.includes('daisy')) matchedKey = 'margarita';
  else if (normalized.includes('limonero') || normalized.includes('llimoner') || normalized.includes('lemon')) matchedKey = 'limonero';
  else if (normalized.includes('lavanda') || normalized.includes('espigol') || normalized.includes('lavender')) matchedKey = 'lavanda';
  else if (normalized.includes('poto') || normalized.includes('potus') || normalized.includes('pothos') || normalized.includes('escindaps')) matchedKey = 'poto';
  else if (normalized.includes('geranio') || normalized.includes('gerani') || normalized.includes('geranium') || normalized.includes('pelargonium')) matchedKey = 'geranio';
  else if (normalized.includes('aloe') || normalized.includes('vera')) matchedKey = 'aloe vera';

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
      approximateHeight: p.size[langKey] || p.size.es,
      leafType: p.characteristics.leafType[langKey] || p.characteristics.leafType.es,
      flowerColor: p.characteristics.flowerColor ? (p.characteristics.flowerColor[langKey] || p.characteristics.flowerColor.es) : undefined
    },
    curiosities: p.curiosities[langKey] || p.curiosities.es,
    imageUrl: '',
    isPlant: true,
    isCertain: true,
    confidencePercentage
  };
}

export const FEATURED_ITEMS: PlantInfo[] = [];
