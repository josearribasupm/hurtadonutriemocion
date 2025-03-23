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
    basePath: '/hurtadonutriemocion', // Prefijo para las rutas en GitHub Pages
    assetPrefix: '/hurtadonutriemocion', // Prefijo para los recursos estáticos
  }),
};

module.exports = nextConfig;