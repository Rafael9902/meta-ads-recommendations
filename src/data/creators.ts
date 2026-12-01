import type { ImageMetadata } from 'astro';
import pachecoPhoto from '@/assets/images/home/creator-pacheco.jpg';
import avendanoPhoto from '@/assets/images/home/creator-avendano.png';
import type { SocialNetwork, SocialTheme } from './social-icons';

export interface SocialLink {
  network: SocialNetwork;
  href: string;
}

export interface Creator {
  name: string;
  role: string;
  photo: ImageMetadata;
  /** Focal point used when cropping the portrait (CSS object-position). */
  photoPosition: string;
  theme: SocialTheme;
  socials: SocialLink[];
}

export const creators: Creator[] = [
  {
    name: 'Valentina Pacheco',
    role: 'Profesional en Publicidad y Marketing digital',
    photo: pachecoPhoto,
    photoPosition: 'center top',
    theme: 'yellow',
    socials: [
      {
        network: 'instagram',
        href: 'https://www.instagram.com/byvalvach',
      },
      {
        network: 'linkedin',
        href: 'https://www.linkedin.com/in/valentina-pacheco-barrera-549651395/',
      },
      {
        network: 'email',
        href: 'mailto:creativebyvalen@gmail.com',
      },
    ],
  },
  {
    name: 'Valentina Avendaño',
    role: 'Profesional en Publicidad y Marketing digital',
    photo: avendanoPhoto,
    photoPosition: 'center 30%',
    theme: 'blue',
    socials: [
      {
        network: 'instagram',
        href: 'https://www.instagram.com/its.valeaa',
      },
      {
        network: 'linkedin',
        href: 'https://www.linkedin.com/in/valentina-avenda%C3%B1o-g%C3%B3mez-92049a302/',
      },
      {
        // MOCK: no email link in the design yet.
        network: 'email',
        href: 'mailto:correo@ejemplo.com',
      },
    ],
  },
];
