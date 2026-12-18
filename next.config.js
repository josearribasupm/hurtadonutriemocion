/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
const isDev = process.env.NEXT_PUBLIC_IS_DEV === 'true';

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true, // Desactiva la optimización de imágenes para sitios estáticos
  },
  // `next dev` usa .next para no tocar docs/ (lo que publica GitHub Pages).
  // `next build` exporta a docs/ (o a out/ con NEXT_PUBLIC_IS_DEV=true).
  distDir: !isProd ? '.next' : isDev ? 'out' : 'docs',
  ...(isProd && {
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || '', // Usa la variable de entorno
    assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || '', // Usa la variable de entorno
  }),
};

module.exports = nextConfig;