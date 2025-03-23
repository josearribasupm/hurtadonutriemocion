/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/hurtadonutriemocion',
  assetPrefix: '/hurtadonutriemocion',
};

module.exports = nextConfig;
