import type { ChecklistBlock, ClosingBlock, KeyPointsBlock, RecommendationsBlock, StepsBlock, VideoCta } from './types';

export const intro =
  'Aprende qué debes tener en cuenta al diseñar y publicar tus anuncios para evitar inconvenientes y promocionar tu restaurante de manera responsable.';

export const policiesLink: VideoCta = {
  text: 'Haz clic aquí para conocer las reglas y políticas de Meta.',
  label: 'Políticas de Meta',
  href: 'https://www.facebook.com/business/help/488043719226449?id=434838534925385',
};

export const whyPolicies: KeyPointsBlock = {
  title: '¿Por qué debes conocer las políticas de Meta?',
  items: [
    {
      title: '¿Por qué existen?',
      text: 'Buscan proteger a las personas que usan la plataforma y mantener la confianza en la publicidad que ven todos los días.',
      icon: 'handshake',
    },
    {
      title: '¿Por qué deben cumplirlas los anuncios?',
      text: 'Un anuncio que no las cumple puede afectar la experiencia de las personas y la reputación del propio restaurante.',
      icon: 'verified',
    },
    {
      title: '¿Qué puede pasar si un anuncio las incumple?',
      text: 'El anuncio puede ser rechazado o retirado, y las infracciones repetidas pueden afectar el estado de toda la cuenta publicitaria.',
      icon: 'block',
    },
    {
      title: 'Relación con la seguridad de los usuarios',
      text: 'Evitan que la publicidad engañe, exponga información sensible o genere una mala experiencia a quien la ve.',
      icon: 'verified_user',
    },
  ],
};

export const keyPoints: KeyPointsBlock = {
  title: 'Qué debes tener en cuenta',
  items: [
    {
      title: 'Contenido permitido',
      text: 'Evita anuncios con contenido engañoso, ofensivo, discriminatorio o que incumpla las normas comunitarias.',
      icon: 'rule',
    },
    {
      title: 'Publicidad de alimentos',
      text: 'Presenta tus productos de forma responsable, sin afirmaciones falsas o beneficios nutricionales y de salud sin sustento.',
      icon: 'restaurant',
    },
    {
      title: 'Derechos de autor',
      text: 'Utiliza imágenes, videos, música y diseños propios o con autorización para uso comercial.',
      icon: 'copyright',
    },
    {
      title: 'Cumplimiento de las normas',
      text: 'Revisa las políticas de publicidad de Meta antes de publicar y consulta el estado de tus anuncios para identificar posibles rechazos o restricciones.',
      icon: 'gavel',
    },
  ],
};

export const rejectedAd: StepsBlock = {
  title: '¿Qué hacer si Meta rechaza tu anuncio?',
  steps: [
    'Identifica cuál anuncio fue rechazado.',
    'Consulta el motivo indicado por Meta.',
    'Revisa qué parte del contenido podría incumplir las políticas.',
    'Corrige el texto, la imagen, la configuración o el destino, según corresponda.',
    'Vuelve a enviar el anuncio corregido cuando sea posible.',
    'Si consideras que el anuncio cumple las políticas y el rechazo fue incorrecto, solicita una revisión.',
  ],
};

export const recommendations: RecommendationsBlock = {
  title: 'Recomendaciones',
  items: [
    'Verifica que los precios, descuentos y promociones anunciados sean correctos y estén vigentes.',
    'Explica claramente las condiciones de tus promociones, incluyendo fechas, restricciones o productos participantes.',
    'Revisa que el enlace o número de contacto incluido en el anuncio funcione correctamente y dirija a las personas al lugar indicado.',
    'Si tu restaurante ofrece productos sujetos a restricciones, como bebidas alcohólicas, verifica las condiciones legales y las políticas de Meta antes de anunciarlos.',
    'Consulta las políticas publicitarias de Meta antes de publicar, especialmente si tienes dudas sobre el contenido de tu anuncio.',
    'Si Meta rechaza un anuncio, revisa el motivo indicado y realiza los ajustes necesarios antes de volver a enviarlo.',
  ],
};

export const reviewChecklist: ChecklistBlock = {
  title: 'Cómo revisar tu anuncio antes de publicarlo',
  intro: 'Marca cada punto a medida que lo revises.',
  items: [
    {
      title: 'Revisa el producto o servicio que deseas promocionar',
      details: [
        'Por qué importa: define sobre qué tratará exactamente el anuncio.',
        'Ejemplo: confirmar que el anuncio trata sobre el nuevo menú de almuerzos.',
      ],
    },
    {
      title: 'Verifica si está permitido anunciarlo y si tiene restricciones',
      details: [
        'Por qué importa: algunos productos, como las bebidas alcohólicas, pueden tener condiciones particulares.',
        'Ejemplo: revisar si una promoción de vinos necesita restricciones de edad o ubicación.',
      ],
    },
    {
      title: 'Revisa el texto y las afirmaciones publicitarias',
      details: [
        'Por qué importa: evita incluir información falsa o imposible de respaldar.',
        'Ejemplo: quitar frases como "el mejor de la ciudad" si no pueden sustentarse.',
      ],
    },
    {
      title: 'Comprueba que las fotos y videos representen correctamente el producto',
      details: [
        'Por qué importa: evita que el cliente se sienta engañado al recibir algo distinto.',
        'Ejemplo: usar la foto real del plato que se está promocionando.',
      ],
    },
    {
      title: 'Verifica que las promociones tengan condiciones claras',
      details: [
        'Por qué importa: evita confusión sobre precio, vigencia o disponibilidad.',
        'Ejemplo: indicar que el descuento solo aplica de lunes a jueves.',
      ],
    },
    {
      title: 'Revisa que el anuncio y su destino sean coherentes',
      details: [
        'Por qué importa: quien hace clic debe llegar a donde el anuncio prometió.',
        'Ejemplo: confirmar que el botón de "Pedir ahora" lleve al canal correcto.',
      ],
    },
    {
      title: 'Comprueba que se respeten los derechos de autor y permisos',
      details: [
        'Por qué importa: evita el uso de imágenes, videos o música sin autorización.',
        'Ejemplo: verificar que las fotos usadas sean propias o con licencia.',
      ],
    },
    {
      title: 'Realiza una última revisión antes de enviar el anuncio',
      details: [
        'Por qué importa: una mirada final puede detectar errores que pasaron desapercibidos.',
        'Ejemplo: leer todo el anuncio una vez más antes de publicarlo.',
      ],
    },
  ],
};

export const closing: ClosingBlock = {
  title: '¡Ahora puedes crear anuncios con mayor confianza!',
  text:
    'Recuerda que una buena publicidad no solo debe llamar la atención, también debe comunicar de manera clara, responsable y coherente con lo que ofrece tu restaurante.',
};
