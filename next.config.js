/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true, // Para evitar problemas con las imágenes
  },
  distDir: 'docs', // Genera la carpeta "docs" para la exportación
  ...(isProd && {
    basePath: '/hurtadonutriemocion', // Esto ajusta la base path a la subcarpeta
    assetPrefix: '/hurtadonutriemocion', // Esto ajusta la ruta de los archivos estáticos
  }),
};

module.exports = nextConfig;