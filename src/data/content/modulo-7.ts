import type { ClosingBlock, RecommendationsBlock, StepsBlock } from './types';

export const intro =
  'En este módulo conocerás los errores más comunes al utilizar Meta Ads y crear campañas publicitarias. Aprenderás a identificarlos y evitarlos para optimizar tu inversión, mejorar el rendimiento de tus anuncios y aprovechar al máximo las herramientas de la plataforma.';

export const campaignNotWorking: StepsBlock = {
  title: '¿Qué hacer cuando una campaña no funciona?',
  steps: [
    'Identifica qué resultado esperabas conseguir.',
    'Revisa el estado de la campaña, el conjunto de anuncios y el anuncio.',
    'Comprueba si la configuración corresponde al objetivo.',
    'Revisa la audiencia y la ubicación.',
    'Analiza el contenido y el llamado a la acción.',
    'Comprueba que el canal de contacto funcione correctamente.',
    'Revisa las métricas relacionadas con el objetivo.',
    'Identifica qué elemento necesita ajustes.',
    'Realiza cambios razonados y sigue monitoreando los resultados.',
  ],
};

export const recommendations: RecommendationsBlock = {
  title: 'Recomendaciones',
  items: [
    'Revisa la campaña antes de publicarla.',
    'No tomes decisiones basadas únicamente en likes o impresiones.',
    'Realiza cambios con base en información y no solamente en suposiciones.',
    'Verifica que los canales de contacto estén disponibles.',
    'Aprende de cada campaña y registra los resultados.',
    'Recuerda que la publicidad requiere seguimiento y ajustes constantes.',
  ],
};

// Figma repeats Module 6's message here; this text comes from the first version (artifact). PENDING REVIEW.
export const closing: ClosingBlock = {
  title: '¡Ya sabes identificar y corregir los errores más comunes en tus campañas!',
  text:
    'Con esta mirada crítica, tus próximos anuncios tendrán más probabilidades de lograr lo que te propones.',
};
