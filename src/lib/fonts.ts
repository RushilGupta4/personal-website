import { IBM_Plex_Sans, IBM_Plex_Serif } from 'next/font/google';

/** Body text, and the names of papers, courses and posts. */
export const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-sans'
});

/** Page titles and section headings only. */
export const plexSerif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: '600',
  variable: '--font-serif'
});
