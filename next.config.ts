import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  // Pin the workspace root so Turbopack ignores unrelated lockfiles in parent directories.
  turbopack: {
    root: path.resolve(import.meta.dirname)
  },
  images: {
    // The default sizes plus 1300: the homepage photo renders at ~643px, so 2x screens need
    // ~1285px and would otherwise round up to the 1920px file (about twice the bytes).
    deviceSizes: [640, 750, 828, 1080, 1200, 1300, 1920, 2048, 3840]
  },
  async redirects() {
    return [
      // The old site had a projects section; send its links to the research page.
      { source: '/projects', destination: '/publications', permanent: true },
      { source: '/projects/:path*', destination: '/publications', permanent: true }
    ];
  }
};

export default nextConfig;
