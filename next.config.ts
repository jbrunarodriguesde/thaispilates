import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  output: 'export', trailingSlash: true, poweredByHeader: false,
  images: { loader: 'custom', loaderFile: './lib/image-loader.ts', deviceSizes: [480,800,1200,1600], imageSizes: [480], formats: ['image/webp'] },
};
export default nextConfig;
