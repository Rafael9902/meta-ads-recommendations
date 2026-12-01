import dishPhoto from '@/assets/images/modulo-6/opcion-a-plato.jpg';
import burgerPhoto from '@/assets/images/modulo-6/opcion-b-hamburguesa.jpg';
import type { ClosingBlock, KeyPointsBlock, QuizBlock, RecommendationsBlock } from './types';

export const intro =
  'En este módulo aprenderás a crear anuncios que no solo muestren un plato, sino que comuniquen una propuesta de valor capaz de captar la atención y motivar una acción.';

export const keyPoints: KeyPointsBlock = {
  title: 'Qué debes tener en cuenta',
  items: [
    {
      title: 'Cuida la calidad visual',
      text: 'Utiliza fotografías y videos bien iluminados que destaquen tus platos y productos.',
      icon: 'photo_camera',
    },
    {
      title: 'Captura la atención',
      text: 'Comienza con imágenes, frases o videos llamativos que despierten el interés de tus clientes.',
      icon: 'visibility',
    },
    {
      title: 'Comunica lo que te hace diferente',
      text: 'Destaca tus platos especiales, ingredientes, promociones y la experiencia que ofrece tu restaurante.',
      icon: 'star_shine',
    },
    {
      title: 'Incluye un llamado a la acción',
      text: 'Invita a las personas a consultar el menú, escribir por WhatsApp, visitar tu restaurante o realizar un pedido.',
      icon: 'touch_app',
    },
  ],
};

export const recommendations: RecommendationsBlock = {
  title: 'Recomendaciones',
  items: [
    'Utiliza fotografías y videos propios de los platos que ofrece tu restaurante. Mostrar tus productos reales genera mayor confianza en los clientes.',
    'Comienza tus anuncios con una frase llamativa que despierte la curiosidad o el interés de las personas.',
    'Utiliza textos cortos, claros y cercanos. Comunica la información más importante sin saturar a las personas con demasiado contenido.',
    'Aprovecha diferentes formatos, como fotografías, videos, historias y carruseles, para mostrar tus productos de distintas maneras.',
    'Crea contenido que responda a los intereses de tus clientes: presenta el menú, muestra cómo preparas tus platos, comparte promociones o destaca las experiencias de quienes visitan tu restaurante.',
    'Antes de publicar, revisa la ortografía, los precios, los datos de contacto y que toda la información sea correcta.',
  ],
};

export const activity: QuizBlock = {
  title: 'Actividad interactiva',
  questions: [
    {
      prompt: 'Un restaurante quiere promocionar su nuevo menú. ¿Qué publicación elegirías?',
      options: [
        {
          label: 'Opción A',
          image: {
            src: dishPhoto,
            alt: 'Opción A: foto de un plato sobreexpuesta y desenfocada, con colores lavados y azulados.',
          },
        },
        {
          label: 'Opción B',
          correct: true,
          image: {
            src: burgerPhoto,
            alt: 'Opción B: foto bien iluminada y nítida de una hamburguesa con queso, tomate y lechuga, acompañada de papas fritas.',
          },
        },
      ],
      explanation:
        'Una fotografía atractiva, bien iluminada y que resalte los detalles del plato puede despertar el apetito y captar la atención de tus clientes.',
    },
    {
      prompt:
        'Un restaurante publica una fotografía de su nuevo postre. ¿Qué texto invita mejor a interactuar?',
      options: [
        { label: 'A. Nuevo postre disponible.' },
        { label: 'B. ¿Se te antojó? Escríbenos por WhatsApp y pide el tuyo.', correct: true },
        { label: 'C. Mira esta fotografía.' },
      ],
      explanation:
        'Un llamado a la acción invita directamente a las personas a interactuar y facilita que pasen del interés a realizar un pedido.',
    },
    {
      prompt:
        'El restaurante quiere conseguir más seguidores. ¿Cuál sería el mejor cierre para su publicación?',
      options: [
        { label: 'A. Síguenos para descubrir nuevos platos, promociones y novedades.', correct: true },
        { label: 'B. Tenemos muchos platos deliciosos.' },
        { label: 'C. Gracias por visitarnos.' },
      ],
      explanation:
        'Un llamado a seguir la cuenta, acompañado de un beneficio para el usuario, le da una razón para mantenerse conectado con el restaurante.',
    },
  ],
};

export const closing: ClosingBlock = {
  title: '¡Ya sabes cómo construir un anuncio que capte la atención y comunique bien!',
  text:
    'Lleva estas ideas a tu propio restaurante y sigue practicando con distintos formatos y mensajes.',
};
