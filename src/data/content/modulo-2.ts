import type { KeyPointsBlock, QuizBlock, RecommendationsBlock } from './types';

export const intro =
  'Aprende a elegir el objetivo adecuado para tu campaña según las metas de tu restaurante y los resultados que deseas alcanzar.';

export const keyPoints: KeyPointsBlock = {
  title: 'Qué debes tener en cuenta',
  items: [
    {
      title: 'Define tu meta',
      text: 'Identifica si quieres dar a conocer tu restaurante, atraer visitas, recibir mensajes o aumentar las ventas.',
      icon: 'flag',
    },
    {
      title: 'Conoce los seis objetivos',
      text: 'Reconocimiento, tráfico, interacción, clientes potenciales, promoción de aplicaciones y ventas.',
      icon: 'category',
    },
    {
      title: 'Piensa en tus clientes',
      text: 'Determina qué acción quieres que realicen las personas después de ver tu anuncio.',
      icon: 'groups',
    },
    {
      title: 'Elige el objetivo adecuado',
      text: 'Selecciona el que mejor se ajuste a las necesidades de tu restaurante y a los resultados que buscas.',
      icon: 'target',
    },
  ],
};

export const recommendations: RecommendationsBlock = {
  title: 'Recomendaciones',
  items: [
    'No elijas un objetivo únicamente porque sea el más popular. Selecciona el que esté relacionado con el resultado que deseas conseguir.',
    'No confundas las interacciones con las ventas. Tener muchos comentarios o «me gusta» no significa necesariamente que estés consiguiendo pedidos.',
    'Asegúrate de que el contenido del anuncio, el objetivo de la campaña y el destino al que se dirige a las personas sean coherentes.',
    'Antes de invertir, verifica que puedas atender los mensajes, pedidos o solicitudes que esperas recibir.',
    'Establece desde el principio cómo vas a medir el éxito de tu campaña. Por ejemplo, conversaciones iniciadas, pedidos recibidos o visitas al menú.',
    'Recuerda que elegir correctamente el objetivo ayuda a orientar la campaña, pero no garantiza resultados comerciales.',
  ],
};

export const quiz: QuizBlock = {
  title: 'Juega y Aprende',
  intro: 'Relaciona cada situación con el objetivo publicitario más adecuado.',
  questions: [
    {
      prompt: '"Quiero que más personas conozcan mi restaurante."',
      options: [{ label: 'Interacción' }, { label: 'Reconocimiento', correct: true }, { label: 'Tráfico' }],
      explanation:
        'El objetivo de reconocimiento permite que más personas descubran tu restaurante y conozcan tu marca.',
    },
    {
      prompt: '"Quiero promocionar un nuevo plato o producto."',
      options: [{ label: 'Reconocimiento' }, { label: 'Interacción', correct: true }, { label: 'Ventas' }],
      explanation:
        'El objetivo de interacción ayuda a generar interés en tu nuevo producto y motivar a las personas a reaccionar, comentar o compartir tu publicación.',
    },
    {
      prompt: '"Quiero conseguir pedidos y compras."',
      options: [{ label: 'Ventas', correct: true }, { label: 'Tráfico' }, { label: 'Clientes potenciales' }],
      explanation:
        'El objetivo de ventas busca incentivar acciones de compra, como realizar pedidos o adquirir tus productos.',
    },
    {
      prompt: '"Quiero captar personas interesadas en un servicio o evento gastronómico."',
      options: [
        { label: 'Promoción de apps' },
        { label: 'Clientes potenciales', correct: true },
        { label: 'Interacción' },
      ],
      explanation:
        'El objetivo de clientes potenciales permite recopilar información de personas interesadas en tu servicio, evento o propuesta gastronómica.',
    },
  ],
};
