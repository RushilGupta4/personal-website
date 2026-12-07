/**
 * Application Constants
 * --------------------
 * This file contains global constants used throughout the application
 */

// Site URLs
export const baseUrl = 'https://rushilgupta.in';
/** The normalized absolute root URL used in canonical URLs and JSON-LD. */
export const siteUrl = new URL(baseUrl).href;
export const siteId = `${siteUrl}#website`;
export const personId = `${siteUrl}#person`;
export const siteTitle = 'Rushil Gupta';
export const siteDescription = 'Rushil Gupta is a senior at Ashoka University, with research interests in machine learning, optimisation, and applied probability.';

export function absoluteUrl(path = '/'): string {
  return new URL(path, siteUrl).href;
}

// Social media links
export const socialLinks = {
  scholar: 'https://scholar.google.com/citations?user=yn5rnr4AAAAJ&hl=en',
  linkedin: 'https://www.linkedin.com/in/rushilgupta4',
  github: 'https://github.com/RushilGupta4',
  twitter: 'https://x.com/GuptaRushil4',
  email: 'mailto:rushilgupta4@gmail.com'
};

// Navigation routes interface
export interface NavRoute {
  name: string; // Display name for the route
  path: string; // URL path
  exact?: boolean; // Whether to match the path exactly
}

// Main navigation routes
export const NAVIGATION_ROUTES: NavRoute[] = [
  { name: 'Home', path: '/', exact: true },
  { name: 'Blogs', path: '/blogs' },
  { name: 'Publications', path: '/publications' },
  { name: 'Teaching', path: '/teaching' }
];
