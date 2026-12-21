import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Fully static export: `npm run build` writes a deployable site to ./out
  output: 'export',
  trailingSlash: true,
  // Images are pre-optimized to WebP at build-time sizes in /public/images
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
