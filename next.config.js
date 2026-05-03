/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // This creates the "out" folder Vercel is looking for
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;