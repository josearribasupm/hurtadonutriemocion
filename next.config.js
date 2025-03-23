/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true, // Desactiva la optimización de imágenes para sitios estáticos
  },
  distDir: 'docs', // Carpeta de salida para GitHub Pages
  ...(isProd && {
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || '', // Usa la variable de entorno
    assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || '', // Usa la variable de entorno
  }),
};

module.exports = nextConfig;