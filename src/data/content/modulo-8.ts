import type { ClosingBlock, KeyPointsBlock, RecommendationsBlock, StepsBlock, VideoCta } from './types';

export const intro =
  'Aprende a analizar los resultados de tus campañas en Meta Ads, interpretar las métricas más importantes y evaluar el rendimiento de tus anuncios.';

export const metricsLink: VideoCta = {
  text: 'Haz clic para conocer cómo analizar las métricas.',
  label: 'Conoce las métricas',
  href: 'https://www.youtube.com/watch?v=fGv6_UVP8Fc&t=94s',
};

/** Read left to right, row by row (two columns on desktop). */
export const effectiveCampaign: RecommendationsBlock = {
  title: '¿Cómo saber si tu campaña fue efectiva?',
  items: [
    'Si se consiguió el resultado esperado.',
    'Qué respuesta tuvo el público.',
    'Cuánto presupuesto se utilizó.',
    'Si los resultados fueron relevantes para el negocio.',
    'Cuánto costó cada resultado.',
    'Qué aspectos se pueden mejorar.',
  ],
};

export const keyPoints: KeyPointsBlock = {
  title: 'Qué debes tener en cuenta',
  items: [
    {
      title: 'Revisa las métricas',
      text: 'Analiza el alcance, las impresiones, las interacciones, los clics y los mensajes recibidos.',
      icon: 'bar_chart',
    },
    {
      title: 'Evalúa el rendimiento de tu inversión',
      text: 'Identifica cuánto estás gastando y qué resultados estás obteniendo con tu presupuesto.',
      icon: 'paid',
    },
    {
      title: 'Compara los resultados con tus objetivos',
      text: 'Verifica si tus anuncios están generando visitas, consultas por WhatsApp o pedidos.',
      icon: 'fact_check',
    },
    {
      title: 'Identifica oportunidades de mejora',
      text: 'Analiza qué anuncios funcionan mejor y ajusta tus campañas para obtener mejores resultados.',
      icon: 'trending_up',
    },
  ],
};

export const recommendations: RecommendationsBlock = {
  title: 'Recomendaciones',
  items: [
    'Antes de analizar los resultados, recuerda cuál era el propósito de tu campaña. No es lo mismo buscar reconocimiento para tu restaurante que conseguir pedidos por WhatsApp.',
    'No te fijes únicamente en el alcance o la cantidad de «me gusta». Presta atención a los resultados que realmente se relacionan con lo que querías conseguir.',
    'Si tu objetivo es recibir pedidos, lleva un registro de cuántas personas escriben por WhatsApp y cuántas de esas conversaciones se convierten en compras.',
    'Compara el dinero invertido con los resultados obtenidos para identificar si la campaña está generando beneficios para tu negocio.',
    'No tomes decisiones basándote en un solo día de resultados. Revisa el comportamiento de la campaña durante un periodo adecuado.',
    'Ten en cuenta que no todos los resultados se reflejan inmediatamente en las ventas. Algunas campañas ayudan primero a que más personas conozcan tu restaurante.',
  ],
};

export const nextCampaignTips: StepsBlock = {
  title: 'Tips para tu próxima campaña',
  steps: [
    'Identifica qué funcionó mejor.',
    'Reconoce qué elementos tuvieron un desempeño bajo.',
    'Revisa el contenido, la audiencia y el objetivo.',
    'Compara los resultados de manera coherente.',
    'Identifica qué ajustes pueden tener sentido.',
    'Registra los aprendizajes.',
    'Aplica mejoras en futuras campañas y vuelve a evaluar.',
  ],
};

export const closing: ClosingBlock = {
  title: '¡Completaste la Guía de recomendaciones Meta Ads!',
  text:
    'Hacer publicidad en Meta Ads es un proceso de aprendizaje, planeación, ejecución y análisis. Como restaurante MiPyme, puedes ir desarrollando tus conocimientos paso a paso, tomar decisiones más informadas y mejorar tus campañas a partir de la experiencia.',
};
