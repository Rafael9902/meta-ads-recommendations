/**
 * Glossary terms (Figma frame "Glosario", node 235:88). Shown alphabetically and
 * filterable by first letter or by search.
 */
export interface GlossaryTerm {
  term: string;
  definition: string;
}

export const glossaryIntro =
  'En este espacio podrás consultar el significado de los términos más usados de manera sencilla y comprender cómo se aplican en las campañas de Meta Ads para restaurantes.';

/** Spanish alphabet used by the letter filter. */
export const ALPHABET = [...'ABCDEFGHIJKLMN', 'Ñ', ...'OPQRSTUVWXYZ'];

/** First letter for filtering: accents removed (Á → A) but Ñ kept as its own letter. */
export const initialOf = (text: string): string => {
  const first = text.trim().charAt(0).toUpperCase();
  return first === 'Ñ' ? first : first.normalize('NFD').replace(/[̀-ͯ]/g, '');
};

const terms: GlossaryTerm[] = [
  {
    term: 'Administrador de anuncios',
    definition:
      'Herramienta de Meta donde se crean, gestionan y revisan los resultados de las campañas publicitarias.',
  },
  {
    term: 'Administrador comercial / portafolio comercial',
    definition:
      'Plataforma donde se gestionan las cuentas publicitarias, páginas y permisos de un negocio.',
  },
  {
    term: 'Alcance',
    definition: 'Cantidad de personas distintas que vieron un anuncio al menos una vez.',
  },
  {
    term: 'Análisis de resultados',
    definition:
      'Proceso de revisar los datos de una campaña para comprender qué funcionó y qué se puede mejorar.',
  },
  {
    term: 'Anuncio',
    definition:
      'Pieza publicitaria (imagen, video o texto) que se muestra a las personas dentro de una campaña.',
  },
  {
    term: 'Audiencia',
    definition:
      'Grupo de personas al que se dirige un anuncio, según ubicación, edad, intereses u otras características.',
  },
  {
    term: 'Audiencia personalizada',
    definition:
      'Audiencia creada a partir de datos propios del negocio, como una lista de contactos o visitantes de un sitio web.',
  },
  {
    term: 'Audiencia similar',
    definition:
      'Audiencia nueva creada a partir de las características de una audiencia personalizada existente.',
  },
  {
    term: 'Campaña',
    definition: 'Estructura que agrupa uno o varios anuncios dirigidos a un mismo objetivo.',
  },
  {
    term: 'Clic',
    definition: 'Acción de presionar sobre un anuncio o alguno de sus elementos.',
  },
  {
    term: 'Clics en el enlace',
    definition:
      'Clics que llevan específicamente al destino del anuncio, como un sitio web o un chat de WhatsApp.',
  },
  {
    term: 'Conversaciones iniciadas',
    definition: 'Cantidad de conversaciones de mensajería atribuidas al anuncio.',
  },
  {
    term: 'Conversión',
    definition:
      'Acción específica que se considera valiosa para el negocio, como completar una compra o enviar un mensaje.',
  },
  {
    term: 'Costo por clic (CPC)',
    definition: 'Costo promedio que se paga por cada clic recibido en el anuncio.',
  },
  {
    term: 'Costo por mil impresiones (CPM)',
    definition: 'Costo promedio de mostrar el anuncio mil veces.',
  },
  {
    term: 'Costo por resultado',
    definition: 'Costo promedio de cada resultado obtenido, según el objetivo configurado.',
  },
  {
    term: 'Creatividad publicitaria',
    definition:
      'Conjunto de elementos visuales y de texto que conforman un anuncio, como la imagen, el video y el texto.',
  },
  {
    term: 'CTR',
    definition: 'Porcentaje de impresiones que generaron un clic.',
  },
  {
    term: 'Engagement / interacción',
    definition: 'Likes, comentarios, reacciones y veces que se compartió un anuncio.',
  },
  {
    term: 'Entrega del anuncio',
    definition:
      'Proceso mediante el cual Meta muestra el anuncio a las personas de la audiencia seleccionada.',
  },
  {
    term: 'Estrategia publicitaria',
    definition:
      'Plan general que define los objetivos, el público y los recursos que se usarán en la publicidad de un negocio.',
  },
  {
    term: 'Formato publicitario',
    definition:
      'Forma en la que se presenta el anuncio: imagen única, video, carrusel, historias o reels.',
  },
  {
    term: 'Frecuencia',
    definition: 'Promedio de veces que cada persona vio el anuncio.',
  },
  {
    term: 'Impresiones',
    definition:
      'Cantidad total de veces que se mostró el anuncio; pueden repetirse por persona.',
  },
  {
    term: 'Indicadores clave de desempeño (KPI)',
    definition:
      'Métricas específicas que se eligen para evaluar si una campaña está cumpliendo su objetivo.',
  },
  {
    term: 'Interacción',
    definition:
      'Sinónimo de engagement: likes, comentarios y reacciones que recibe un anuncio.',
  },
  {
    term: 'Leads / clientes potenciales',
    definition: 'Personas que dejaron sus datos de contacto a través de un anuncio.',
  },
  {
    term: 'Llamada a la acción (CTA)',
    definition:
      'Texto o botón que indica a la persona qué hacer después de ver el anuncio.',
  },
  {
    term: 'Meta Ads',
    definition:
      'Plataforma publicitaria de Meta para crear y gestionar anuncios en Facebook, Instagram y otras aplicaciones.',
  },
  {
    term: 'Meta Business Suite',
    definition:
      'Plataforma donde se administran las páginas, publicaciones y mensajes de un negocio en Meta.',
  },
  {
    term: 'Métricas',
    definition:
      'Datos numéricos que muestran el comportamiento y los resultados de una campaña.',
  },
  {
    term: 'Objetivo publicitario',
    definition:
      'Resultado que se busca conseguir con una campaña, como ventas, mensajes o reconocimiento.',
  },
  {
    term: 'Página de Facebook',
    definition:
      'Perfil público de un negocio en Facebook, necesario para publicitar en Meta Ads.',
  },
  {
    term: 'Píxel de Meta',
    definition:
      'Código que se instala en un sitio web para medir acciones realizadas por personas que llegan desde un anuncio.',
  },
  {
    term: 'Política publicitaria',
    definition:
      'Conjunto de reglas de Meta que todo anuncio debe cumplir para poder publicarse.',
  },
  {
    term: 'Presupuesto diario',
    definition:
      'Monto aproximado que se gastará cada día mientras la campaña esté activa.',
  },
  {
    // PENDING REVIEW: Figma repeats the ROI definition here; written from Module 4's table.
    term: 'Presupuesto total',
    definition:
      'Monto que se distribuye durante todo el periodo de una campaña con fecha de inicio y fin.',
  },
  {
    term: 'Reconocimiento',
    definition:
      'Objetivo publicitario orientado a dar a conocer una marca o negocio a más personas.',
  },
  {
    term: 'Resultados',
    definition:
      'Acciones que Meta registra según el objetivo y la configuración de la campaña.',
  },
  {
    // Figma shows the Píxel de Meta text here by mistake; this is the ROI definition from Figma.
    term: 'Retorno de la inversión (ROI)',
    definition:
      'Relación entre lo invertido en publicidad y el beneficio obtenido a cambio.',
  },
  {
    term: 'Segmentación',
    definition:
      'Proceso de definir las características del público al que se dirigirá un anuncio.',
  },
  {
    term: 'Seguimiento',
    definition:
      'Revisión continua del comportamiento y los resultados de una campaña a lo largo del tiempo.',
  },
  {
    term: 'Ubicaciones publicitarias',
    definition:
      'Espacios donde puede aparecer un anuncio, como el feed, las historias o los reels.',
  },
  {
    term: 'Ventas',
    definition:
      'Objetivo publicitario orientado a generar compras o pedidos a través del anuncio.',
  },
];

/** Terms in Spanish alphabetical order. */
export const glossary: GlossaryTerm[] = [...terms].sort((a, b) =>
  a.term.localeCompare(b.term, 'es', { sensitivity: 'base' }),
);

/** Terms grouped by first letter, in alphabet order (only letters that have terms). */
export const glossaryByLetter = ALPHABET.map((letter) => ({
  letter,
  terms: glossary.filter((entry) => initialOf(entry.term) === letter),
})).filter((group) => group.terms.length > 0);
