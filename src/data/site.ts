export interface NavLink {
  label: string;
  href: string;
}

export const site = {
  name: 'Guía de recomendaciones Meta Ads',
  shortName: 'Guía Meta Ads',
  description:
    'Aprende a planificar, crear y gestionar campañas publicitarias en Meta Ads para impulsar la presencia digital de tu restaurante.',
  tagline: 'Guía educativa sobre Meta Ads para restaurantes.',
  /** Program and university, shown in the footer (one line each). */
  affiliation: ['Publicidad y Marketing Digital', 'Universidad de Investigación y Desarrollo - UDI'],
  locale: 'es_CO',
  lang: 'es-CO',
  copyright: '© 2026 Guía de recomendaciones Meta Ads. Proyecto de grado — UDI.',
} as const;

export const routes = {
  home: '/',
  glossary: '/glosario',
  purpose: '/#proposito',
  creators: '/#creadoras',
} as const;

export const footerLinks: NavLink[] = [
  { label: 'Inicio', href: routes.home },
  { label: 'Glosario', href: routes.glossary },
  { label: 'Nuestro propósito', href: routes.purpose },
  { label: 'Creadoras', href: routes.creators },
];
