import type { ImageMetadata } from 'astro';
import igYellow from '@/assets/images/social/ig-yellow.png';
import inYellow from '@/assets/images/social/in-yellow.png';
import mailYellow from '@/assets/images/social/mail-yellow.png';
import igBlue from '@/assets/images/social/ig-blue.png';
import inBlue from '@/assets/images/social/in-blue.png';
import mailBlue from '@/assets/images/social/mail-blue.png';

export type SocialNetwork = 'instagram' | 'linkedin' | 'email';
export type SocialTheme = 'yellow' | 'blue';

export const socialLabels: Record<SocialNetwork, string> = {
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  email: 'Correo electrónico',
};

export const socialIcons: Record<SocialTheme, Record<SocialNetwork, ImageMetadata>> = {
  yellow: { instagram: igYellow, linkedin: inYellow, email: mailYellow },
  blue: { instagram: igBlue, linkedin: inBlue, email: mailBlue },
};
