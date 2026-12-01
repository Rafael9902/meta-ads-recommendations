import type { ClosingBlock, DetailCardsBlock, KeyPointsBlock, RecommendationsBlock } from './types';

export const intro =
  'Identifica tu público objetivo y aprende a utilizar las herramientas de segmentación de Meta Ads para encontrar públicos relevantes para tu restaurante.';

export const segmentationTypes: DetailCardsBlock = {
  title: 'Conoce los tipos de segmentación más a detalle',
  cards: [
    {
      title: 'Públicos personalizados',
      paragraphs: [
        'Permiten llegar a personas que ya tuvieron algún contacto con el negocio: interacciones con la página o el perfil, personas que vieron ciertos videos, visitantes del sitio web (si hay medición configurada) o listas de clientes, cuando su uso cumple con las políticas de privacidad aplicables.',
        'Suelen ser un buen punto de partida para reconectar con personas que ya conocen el restaurante.',
      ],
    },
    {
      title: 'Públicos similares',
      paragraphs: [
        'Cuando esta opción está disponible, permiten encontrar personas nuevas con características parecidas a las de un público de origen, como tus clientes actuales.',
        'Ejemplo: un restaurante busca llegar a personas parecidas a quienes ya interactúan con su página.',
        'Se construyen a partir de un público personalizado existente.',
      ],
    },
    {
      title: 'Público Advantage+',
      paragraphs: [
        'Es la herramienta con la que Meta usa sus propios sistemas de inteligencia artificial para encontrar personas con posibilidades de responder al anuncio, más allá de lo que se haya definido manualmente.',
      ],
      note: {
        label: 'Controles vs. sugerencias:',
        text: 'ubicación, edad mínima e idioma suelen funcionar como controles; características como edad, género, intereses o públicos personalizados suelen funcionar como sugerencias que el sistema puede ampliar para buscar mejores oportunidades.',
      },
    },
    {
      title: 'Intereses y comportamientos',
      paragraphs: [
        'Ayudan a orientar la publicidad hacia personas con afinidades relacionadas con tu propuesta, por ejemplo: gastronomía, café, comida saludable o repostería.',
      ],
      note: {
        label: 'Recomendación:',
        items: [
          'Las opciones disponibles cambian con el tiempo y elegir un interés no garantiza que esa persona compre o visite el restaurante.',
        ],
      },
    },
    {
      title: 'Características demográficas',
      paragraphs: [
        'Permiten orientar la campaña según datos como edad o género, de acuerdo con las opciones que Meta tenga disponibles.',
      ],
      note: {
        label: 'Recomendación:',
        items: [
          'Deben responder a una necesidad real del negocio, no a una suposición sobre quién "debería" ser el cliente.',
        ],
      },
    },
  ],
};

export const keyPoints: KeyPointsBlock = {
  title: 'Qué debes tener en cuenta',
  items: [
    {
      title: 'Ubicación geográfica',
      text: 'Selecciona la ciudad, los barrios o las zonas cercanas a tu restaurante para llegar a clientes potenciales.',
      icon: 'location_on',
    },
    {
      title: 'Edad y características del público',
      text: 'Define el rango de edad y los datos demográficos de las personas que quieres alcanzar.',
      icon: 'diversity_3',
    },
    {
      title: 'Conoce los tipos de segmentación',
      text: 'Existen diferentes opciones, como la segmentación detallada, personalizada y similar, que te permiten llegar a distintos grupos de personas.',
      icon: 'filter_alt',
    },
    {
      title: 'Define tu público ideal',
      text: 'Identifica quiénes tienen mayor probabilidad de visitar tu restaurante, consultar tu menú o realizar un pedido.',
      icon: 'person_check',
    },
  ],
};

export const recommendations: RecommendationsBlock = {
  title: 'Recomendaciones',
  items: [
    'Antes de crear un anuncio, identifica quiénes son tus clientes habituales y qué características tienen.',
    'Utiliza los intereses de las personas como una orientación, pero no limites demasiado el público. Permite que los anuncios también puedan llegar a nuevos clientes.',
    'Si tienes una base de clientes que han aceptado recibir comunicaciones, puedes utilizarla para crear públicos que te ayuden a llegar a personas con características similares, respetando las normas de protección de datos.',
    'Evita crear anuncios para todo el mundo sin tener claro a quién quieres atraer.',
    'Revisa periódicamente si las personas que interactúan con tus anuncios coinciden con el público que deseas alcanzar.',
    'Recuerda que conocer a tus clientes te ayuda a invertir mejor tu presupuesto y a crear anuncios más cercanos a sus gustos y necesidades.',
  ],
};

export const closing: ClosingBlock = {
  title: '¡Ya sabes a quién quieres llegar!',
  text:
    'Recuerda que conocer a tu público objetivo es el primer paso para crear campañas más relevantes para tu restaurante.',
};
