// MOCK: test video used by every module until the real videos are provided.
const TEST_VIDEO_URL = 'https://youtu.be/heNNrEaCp_M';

export interface Module {
  number: number;
  slug: string;
  /** Title shown on the module page. */
  title: string;
  /** Title shown in the learning-path menu (may differ from the page title). */
  menuTitle: string;
  /** One-line summary shown in the learning-path menu. */
  summary: string;
  /** YouTube URL of the module video. */
  videoUrl: string;
}

export const modules: Module[] = [
  {
    number: 1,
    slug: 'modulo-1-configura-tu-cuenta',
    title: 'Configura tu cuenta publicitaria',
    menuTitle: 'Configura tu cuenta',
    summary: 'Cómo crear y preparar tu cuenta publicitaria.',
    videoUrl: TEST_VIDEO_URL,
  },
  {
    number: 2,
    slug: 'modulo-2-elige-tu-objetivo',
    title: 'Elige tu objetivo',
    menuTitle: 'Elige tu objetivo',
    summary: 'Qué objetivo publicitario elegir según lo que quieres lograr.',
    videoUrl: 'https://youtu.be/qGD-OmfQUbQ',
  },
  {
    number: 3,
    slug: 'modulo-3-llega-a-tu-publico',
    title: 'Llega a tu público',
    menuTitle: 'Llega a tu público',
    summary: 'Cómo segmentar y llegar a las personas adecuadas.',
    videoUrl: 'https://youtu.be/1lyu1KKwC74',
  },
  {
    number: 4,
    slug: 'modulo-4-define-tu-presupuesto',
    title: 'Define tu presupuesto',
    menuTitle: 'Define tu presupuesto',
    summary: 'Cómo definir tu presupuesto para anuncios y campañas.',
    videoUrl: 'https://youtu.be/4N1iwQxiHrs',
  },
  {
    number: 5,
    slug: 'modulo-5-anunciate-con-confianza',
    title: 'Anúnciate con confianza',
    menuTitle: 'Anúnciate con confianza',
    summary: 'Reglas de Meta para publicar anuncios correctamente.',
    videoUrl: 'https://youtu.be/K7l5ZeVVoCA',
  },
  {
    number: 6,
    slug: 'modulo-6-crea-contenido-atractivo',
    title: 'Crea contenido atractivo',
    menuTitle: 'Crear contenido atractivo',
    summary: 'Cómo crear anuncios atractivos para tu restaurante.',
    videoUrl: 'https://youtu.be/tSi6Dn1H36Y',
  },
  {
    number: 7,
    slug: 'modulo-7-evita-errores-comunes',
    title: 'Evita errores comunes',
    menuTitle: 'Evita errores comunes',
    summary: 'Errores frecuentes en campañas y cómo evitarlos.',
    videoUrl: 'https://youtu.be/a3hOeU7w59o',
  },
  {
    number: 8,
    slug: 'modulo-8-analiza-tus-resultados',
    // PENDING: page says "Analiza tus resultados", menu says "Mide tus resultados".
    title: 'Analiza tus resultados',
    menuTitle: 'Mide tus resultados',
    summary: 'Cómo medir tus anuncios y mejorar sus resultados.',
    videoUrl: TEST_VIDEO_URL,
  },
];

export function getModule(number: number): Module {
  const module = modules.find((m) => m.number === number);
  if (!module) throw new Error(`Unknown module: ${number}`);
  return module;
}

/** Previous and next modules, `undefined` at the ends of the path. */
export const getAdjacentModules = (module: Module) => ({
  previous: modules.find((m) => m.number === module.number - 1),
  next: modules.find((m) => m.number === module.number + 1),
});

export const moduleHref = (module: Module): string => `/${module.slug}`;

export const formatModuleNumber = (n: number): string => String(n).padStart(2, '0');
