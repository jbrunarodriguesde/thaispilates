import type { ImageLoaderProps } from 'next/image';
export default function imageLoader({src, width}: ImageLoaderProps) {
  if (!src.startsWith('/images/') || !src.endsWith('.webp')) return src;
  const size = [480,800,1200,1600].find(s => s >= width) ?? 1600;
  return src.replace('.webp', `-${size}.webp`);
}
