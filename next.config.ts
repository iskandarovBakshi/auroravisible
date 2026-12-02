import type { NextConfig } from 'next';
import { removedDestinationRedirects } from './src/data/destinations/removed';

// Baked map geometry (pnpm build:maps). Unhashed name, so a day of cache
// plus a week of background revalidation, not "immutable".
const MAPS_CACHE_CONTROL = 'public, max-age=86400, stale-while-revalidate=604800';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Self-contained server bundle for the Docker image (see Dockerfile).
  output: 'standalone',
  experimental: {
    // Inline the (small) stylesheets so first paint doesn't wait on three
    // render-blocking CSS requests. Production builds only.
    inlineCss: true,
  },
  async redirects() {
    return removedDestinationRedirects();
  },
  async headers() {
    return [
      {
        source: '/maps/:path*',
        headers: [{ key: 'Cache-Control', value: MAPS_CACHE_CONTROL }],
      },
    ];
  },
};

export default nextConfig;
