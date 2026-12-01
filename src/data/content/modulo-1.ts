import type { ChecklistBlock, KeyPointsBlock, RecommendationsBlock } from './types';

export const intro =
  'Aprende a configurar tu cuenta publicitaria en Meta Ads y prepara las herramientas necesarias para crear y administrar anuncios para tu restaurante.';

export const keyPoints: KeyPointsBlock = {
  title: 'Qué debes tener en cuenta',
  items: [
    {
      title: 'Crea la página de Facebook de tu restaurante',
      text: 'Es el perfil público del negocio: la que ven tus clientes. Toda publicidad en Facebook se publica a nombre de una página, nunca de un perfil personal.',
      icon: 'storefront',
    },
    {
      title: 'Crea o accede a tu portafolio comercial',
      text: 'Centraliza los activos digitales de tu restaurante en un mismo lugar.',
      icon: 'business_center',
    },
    {
      title: 'Vincula tus redes sociales',
      text: 'Conecta tu página de Facebook y tu cuenta profesional de Instagram.',
      icon: 'link',
    },
    {
      title: 'Configura tu cuenta publicitaria',
      text: 'Asigna un nombre a tu negocio y selecciona correctamente la moneda (COP) y la zona horaria (Bogotá).',
      icon: 'manage_accounts',
    },
  ],
};

export const recommendations: RecommendationsBlock = {
  title: 'Recomendaciones',
  items: [
    'Utiliza tu cuenta personal de Facebook para administrar la publicidad de tu restaurante. No necesitas crear un perfil personal nuevo para el negocio.',
    'Conecta la página de Facebook con el Instagram de tu restaurante para que puedas administrar ambas cuentas desde un mismo lugar.',
    'Organiza las cuentas de tu negocio desde las herramientas comerciales de Meta y asegúrate de que estén a nombre de tu restaurante.',
    'No compartas tus contraseñas con empleados o personas externas. Si alguien necesita ayudarte, puedes darle acceso desde las opciones de configuración.',
    'Mantén tus datos actualizados y revisa quiénes tienen permiso para administrar las cuentas de tu restaurante.',
    'Activa la autenticación en dos pasos, asigna permisos a personas de confianza y agrega un método de pago válido.',
  ],
};

export const checklist: ChecklistBlock = {
  title: 'Checklist de Preparación',
  intro: 'Marca los elementos que ya tienes listos para tu negocio.',
  items: [
    'Tengo creada una página de Facebook de mi negocio.',
    'Mi perfil personal de Facebook está activo para administrar los activos del restaurante.',
    'Tengo vinculada la cuenta profesional de Instagram a la página de Facebook.',
    'Puedo acceder a las herramientas comerciales de Meta.',
    'Creé mi portafolio comercial.',
    'Activé la autenticación en dos pasos y revisé los permisos de acceso a las cuentas.',
  ],
};
