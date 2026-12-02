import type { ImageMetadata } from 'astro';
import guideCover from '@/assets/images/videos/portada-guia.jpg';
import type { MaterialIconName } from '@/components/icons/material';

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
  /**
   * Local preview image, for videos whose HD YouTube thumbnail is a video frame instead of
   * the cover (the cover uploaded to YouTube is smaller than 1280px). Others use YouTube's.
   */
  videoCover?: ImageMetadata;
  /** Icon on the module's card on the home page. */
  icon: MaterialIconName;
}

export const modules: Module[] = [
  {
    number: 1,
    slug: 'modulo-1-configura-tu-cuenta',
    title: 'Configura tu cuenta publicitaria',
    menuTitle: 'Configura tu cuenta',
    summary: 'Cómo crear y preparar tu cuenta publicitaria.',
    videoUrl: 'https://youtu.be/UDCp3hzwjrU',
    icon: 'settings',
  },
  {
    number: 2,
    slug: 'modulo-2-elige-tu-objetivo',
    title: 'Elige tu objetivo',
    menuTitle: 'Elige tu objetivo',
    summary: 'Qué objetivo publicitario elegir según lo que quieres lograr.',
    videoUrl: 'https://youtu.be/7X632R9oNNE',
    icon: 'target',
    videoCover: guideCover,
  },
  {
    number: 3,
    slug: 'modulo-3-llega-a-tu-publico',
    title: 'Llega a tu público',
    menuTitle: 'Llega a tu público',
    summary: 'Cómo segmentar y llegar a las personas adecuadas.',
    videoUrl: 'https://youtu.be/sKqa4q0DjpY',
    icon: 'group',
    videoCover: guideCover,
  },
  {
    number: 4,
    slug: 'modulo-4-define-tu-presupuesto',
    title: 'Define tu presupuesto',
    menuTitle: 'Define tu presupuesto',
    summary: 'Cómo definir tu presupuesto para anuncios y campañas.',
    videoUrl: 'https://youtu.be/wKZcyc84lkc',
    icon: 'credit_card',
  },
  {
    number: 5,
    slug: 'modulo-5-anunciate-con-confianza',
    title: 'Anúnciate con confianza',
    menuTitle: 'Anúnciate con confianza',
    summary: 'Reglas de Meta para publicar anuncios correctamente.',
    videoUrl: 'https://youtu.be/Zd2ovZCOEZo',
    icon: 'verified_user',
  },
  {
    number: 6,
    slug: 'modulo-6-crea-contenido-atractivo',
    title: 'Crea contenido atractivo',
    menuTitle: 'Crear contenido atractivo',
    summary: 'Cómo crear anuncios atractivos para tu restaurante.',
    videoUrl: 'https://youtu.be/4QFbpb3C7dI',
    icon: 'image',
  },
  {
    number: 7,
    slug: 'modulo-7-evita-errores-comunes',
    title: 'Evita errores comunes',
    menuTitle: 'Evita errores comunes',
    summary: 'Errores frecuentes en campañas y cómo evitarlos.',
    videoUrl: 'https://youtu.be/AZzmTFaf7Ks',
    icon: 'warning',
  },
  {
    number: 8,
    slug: 'modulo-8-analiza-tus-resultados',
    // PENDING: page says "Analiza tus resultados", menu says "Mide tus resultados".
    title: 'Analiza tus resultados',
    menuTitle: 'Mide tus resultados',
    summary: 'Cómo medir tus anuncios y mejorar sus resultados.',
    videoUrl: 'https://youtu.be/VPApCfUZAsI',
    icon: 'bar_chart',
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
