/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  distDir: 'docs', // Cambia la carpeta de salida a "docs"
  // Configuración específica para producción
  ...(isProd && {
    basePath: '/hurtadonutriemocion', // Cambia esto si tu repositorio tiene otro nombre
    assetPrefix: '/hurtadonutriemocion',
  }),
};

module.exports = nextConfig;
