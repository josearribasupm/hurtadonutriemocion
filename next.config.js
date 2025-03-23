/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  distDir: 'docs', // Genera la carpeta "docs" en la raíz del proyecto
  //...(isProd && {
  //  basePath: '/hurtadonutriemocion', // Cambia esto si tu repositorio tiene otro nombre
  //  assetPrefix: '/hurtadonutriemocion',
  //}),
};

module.exports = nextConfig;

